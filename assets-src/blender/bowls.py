"""Bowls de Raíz modelados por código (Blender 5.x, modo background).

Uso:
  blender -b -P assets-src/blender/bowls.py -- <salida_dir> [variante ...] [--vista cenital|tres-cuartos] [--muestras N]

Cada variante arma un bowl de cerámica con sus ingredientes por sectores y lo renderiza con fondo
transparente y sombra (shadow catcher) para colocarlo sobre los discos de color del sitio.
"""
import bpy
import bmesh
import math
import random
import sys
from mathutils import Vector, Euler

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
OUT = argv[0] if argv else "//renders"
VISTA = "cenital"
MUESTRAS = 96
RES = 1400
variantes = []
i = 1
while i < len(argv):
    a = argv[i]
    if a == "--vista":
        VISTA = argv[i + 1]; i += 2; continue
    if a == "--muestras":
        MUESTRAS = int(argv[i + 1]); i += 2; continue
    if a == "--res":
        RES = int(argv[i + 1]); i += 2; continue
    variantes.append(a); i += 1


def hexrgb(h, a=1.0):
    h = h.lstrip("#")
    srgb = [int(h[j : j + 2], 16) / 255 for j in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb]
    return (*lin, a)


# ---------------------------------------------------------------- escena
def limpiar():
    bpy.ops.wm.read_factory_settings(use_empty=True)


_mats = {}


def mat(nombre, color, rough=0.55, sss=0.0, var=None, bump=0.0, spec=0.5, clear=0.0):
    """Material con variación de color opcional (ruido) y relieve."""
    key = (nombre, color, rough, var, bump)
    if key in _mats:
        return _mats[key]
    m = bpy.data.materials.new(nombre)
    nt = m.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Roughness"].default_value = rough
    if "Coat Weight" in bsdf.inputs and clear:
        bsdf.inputs["Coat Weight"].default_value = clear
    if sss and "Subsurface Weight" in bsdf.inputs:
        bsdf.inputs["Subsurface Weight"].default_value = sss
        bsdf.inputs["Subsurface Radius"].default_value = (0.2, 0.1, 0.05)
    if var:
        tex = nt.nodes.new("ShaderNodeTexNoise")
        tex.inputs["Scale"].default_value = 18.0
        tex.inputs["Detail"].default_value = 4.0
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].color = hexrgb(color)
        ramp.color_ramp.elements[1].color = hexrgb(var)
        nt.links.new(tex.outputs["Fac"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
        if bump:
            b = nt.nodes.new("ShaderNodeBump")
            b.inputs["Strength"].default_value = bump
            nt.links.new(tex.outputs["Fac"], b.inputs["Height"])
            nt.links.new(b.outputs["Normal"], bsdf.inputs["Normal"])
    else:
        bsdf.inputs["Base Color"].default_value = hexrgb(color)
    _mats[key] = m
    return m


def mat_lulo():
    """Rodaja de lulo: pulpa verde con anillo de semillas y piel naranja (gradiente radial)."""
    if "lulo-rodaja" in _mats:
        return _mats["lulo-rodaja"]
    m = bpy.data.materials.new("lulo-rodaja")
    nt = m.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Roughness"].default_value = 0.25
    tc = nt.nodes.new("ShaderNodeTexCoord")
    grad = nt.nodes.new("ShaderNodeTexGradient")
    grad.gradient_type = "SPHERICAL"
    mapn = nt.nodes.new("ShaderNodeMapping")
    mapn.inputs["Scale"].default_value = (1.0, 1.0, 0.001)
    nt.links.new(tc.outputs["Object"], mapn.inputs["Vector"])
    nt.links.new(mapn.outputs["Vector"], grad.inputs["Vector"])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    els = ramp.color_ramp.elements
    els[0].position = 0.0
    els[0].color = hexrgb("#E08A1E")  # piel
    els[1].position = 0.05
    els[1].color = hexrgb("#F2B33A")
    for pos, col in [(0.08, "#C9D86A"), (0.42, "#9DB548"), (0.5, "#3E4A1E"), (0.56, "#A9C255"), (0.8, "#D8E79A"), (1.0, "#EEF4C8")]:
        e = els.new(pos)
        e.color = hexrgb(col)
    nt.links.new(grad.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    if "Subsurface Weight" in bsdf.inputs:
        bsdf.inputs["Subsurface Weight"].default_value = 0.25
    _mats["lulo-rodaja"] = m
    return m


def obj_de_bmesh(nombre, bm, material=None, smooth=True):
    me = bpy.data.meshes.new(nombre)
    bm.to_mesh(me)
    bm.free()
    if smooth:
        for p in me.polygons:
            p.use_smooth = True
    o = bpy.data.objects.new(nombre, me)
    bpy.context.collection.objects.link(o)
    if material:
        me.materials.append(material)
    return o


def primitivo(tipo, **kw):
    bm = bmesh.new()
    if tipo == "esfera":
        bmesh.ops.create_uvsphere(bm, u_segments=kw.get("u", 12), v_segments=kw.get("v", 8), radius=1.0)
    elif tipo == "ico":
        bmesh.ops.create_icosphere(bm, subdivisions=kw.get("sub", 2), radius=1.0)
    elif tipo == "cubo":
        bmesh.ops.create_cube(bm, size=2.0)
        bmesh.ops.bevel(bm, geom=bm.verts[:] + bm.edges[:], offset=kw.get("bevel", 0.25), segments=2, affect="EDGES")
    elif tipo == "cilindro":
        bmesh.ops.create_cone(bm, cap_ends=True, segments=kw.get("seg", 24), radius1=1.0, radius2=1.0, depth=2.0)
    elif tipo == "media":
        bmesh.ops.create_cone(bm, cap_ends=True, segments=kw.get("seg", 24), radius1=1.0, radius2=1.0, depth=2.0)
        bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(0, 1, 0), clear_inner=True)
        bmesh.ops.contextual_create(bm, geom=[e for e in bm.edges if e.is_boundary])
    return bm


_mallas = {}


def malla(tipo, **kw):
    key = (tipo, tuple(sorted(kw.items())))
    if key not in _mallas:
        o = obj_de_bmesh(f"_{tipo}", primitivo(tipo, **kw))
        _mallas[key] = o.data
        bpy.data.objects.remove(o)
    return _mallas[key]


def pieza(tipo, material, loc, escala, rot=(0, 0, 0), **kw):
    me = malla(tipo, **kw)
    if not me.materials:
        me.materials.append(material)
    o = bpy.data.objects.new(tipo, me)
    bpy.context.collection.objects.link(o)
    o.material_slots[0].link = "OBJECT"
    o.material_slots[0].material = material
    o.location = loc
    o.scale = escala
    o.rotation_euler = rot
    return o


# ---------------------------------------------------------------- bowl
RIM_Z = 0.62
FILL_Z = 0.53


def bowl(color="#F3EDE0", borde="#1B3A2A"):
    perfil = [
        (0.0, 0.0), (0.46, 0.0), (0.52, 0.03), (0.74, 0.12), (0.95, 0.3), (1.1, 0.5), (1.16, RIM_Z - 0.02),
        (1.17, RIM_Z), (1.13, RIM_Z + 0.005), (1.1, RIM_Z - 0.03), (0.98, 0.42), (0.78, 0.22), (0.45, 0.1), (0.0, 0.085),
    ]
    bm = bmesh.new()
    vs = [bm.verts.new((r, 0, z)) for r, z in perfil]
    for a, b in zip(vs, vs[1:]):
        bm.edges.new((a, b))
    bmesh.ops.spin(bm, geom=bm.verts[:] + bm.edges[:], angle=math.tau, steps=96, axis=(0, 0, 1), cent=(0, 0, 0))
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5)
    cer = mat("ceramica", color, rough=0.32, var="#E7DFCF", bump=0.04)
    o = obj_de_bmesh("bowl", bm, cer)
    mod = o.modifiers.new("sub", "SUBSURF")
    mod.levels = 2
    mod.render_levels = 2
    # filete de color en el borde
    bm2 = bmesh.new()
    bmesh.ops.create_cone(bm2, cap_ends=False, segments=96, radius1=1.17, radius2=1.17, depth=0.035)
    r = obj_de_bmesh("borde", bm2, mat("borde", borde, rough=0.3))
    r.location.z = RIM_Z - 0.005
    sol = r.modifiers.new("sol", "SOLIDIFY")
    sol.thickness = 0.04
    # base de relleno (lo que asoma entre ingredientes)
    bm3 = bmesh.new()
    bmesh.ops.create_circle(bm3, cap_ends=True, segments=64, radius=1.04)
    f = obj_de_bmesh("relleno", bm3, mat("relleno", "#3F6B23", rough=0.85, var="#2A4A16", bump=0.6))
    f.location.z = FILL_Z - 0.03
    return o


# ---------------------------------------------------------------- ingredientes
def en_sector(a0, a1, r0, r1, rng):
    a = rng.uniform(a0, a1)
    r = math.sqrt(rng.uniform(r0 * r0, r1 * r1))
    return a, r


def altura(r, a, a0, a1, r0, r1, pico=0.12):
    """Montículo: más alto en el centro del sector."""
    ca = (a0 + a1) / 2
    da = abs(a - ca) / max((a1 - a0) / 2, 1e-3)
    dr = abs(r - (r0 + r1) / 2) / max((r1 - r0) / 2, 1e-3)
    return FILL_Z + pico * max(0.0, 1 - 0.6 * da * da - 0.6 * dr * dr)


def granos(sector, n, colores, tam=0.028, alargado=1.0, pico=0.1, rough=0.6, seed=1, tipo="esfera"):
    rng = random.Random(seed)
    a0, a1, r0, r1 = sector
    mats = [mat(f"grano{c}", c, rough=rough, var=None) for c in colores]
    for k in range(n):
        a, r = en_sector(a0, a1, r0, r1, rng)
        z = altura(r, a, a0, a1, r0, r1, pico) + rng.uniform(-0.01, 0.02)
        s = tam * rng.uniform(0.85, 1.15)
        pieza(tipo, rng.choice(mats), (r * math.cos(a), r * math.sin(a), z), (s * alargado, s, s * 0.8),
              (rng.uniform(0, 3), rng.uniform(0, 3), rng.uniform(0, 6.3)), u=8, v=6)


def tiras(sector, n, color, var, largo=0.26, ancho=0.07, alto=0.05, pico=0.08, seed=2, rough=0.55, radial=True):
    rng = random.Random(seed)
    a0, a1, r0, r1 = sector
    m = mat(f"tira{color}", color, rough=rough, var=var, bump=0.3)
    for k in range(n):
        a, r = en_sector(a0, a1, r0, r1, rng)
        z = altura(r, a, a0, a1, r0, r1, pico) + 0.02
        rot_z = a + (0 if radial else math.pi / 2) + rng.uniform(-0.35, 0.35)
        pieza("cubo", m, (r * math.cos(a), r * math.sin(a), z), (largo / 2 * rng.uniform(0.8, 1.15), ancho / 2, alto / 2),
              (rng.uniform(-0.15, 0.15), rng.uniform(-0.15, 0.15), rot_z), bevel=0.35)


def bolitas(sector, n, colores, radio=0.06, pico=0.06, seed=3, rough=0.3, achatar=0.9, sss=0.0):
    rng = random.Random(seed)
    a0, a1, r0, r1 = sector
    mats = [mat(f"bola{c}{rough}", c, rough=rough, sss=sss) for c in colores]
    for k in range(n):
        a, r = en_sector(a0, a1, r0, r1, rng)
        s = radio * rng.uniform(0.85, 1.12)
        z = altura(r, a, a0, a1, r0, r1, pico) + s * 0.6
        pieza("esfera", rng.choice(mats), (r * math.cos(a), r * math.sin(a), z), (s, s * rng.uniform(0.9, 1.05), s * achatar),
              (0, 0, rng.uniform(0, 6.3)), u=16, v=10)


def rodajas(sector, n, material, radio=0.13, grosor=0.025, seed=4, inclin=0.35, pico=0.06):
    rng = random.Random(seed)
    a0, a1, r0, r1 = sector
    for k in range(n):
        t = (k + 0.5) / n
        a = a0 + (a1 - a0) * t + rng.uniform(-0.05, 0.05)
        r = (r0 + r1) / 2 + rng.uniform(-0.08, 0.08)
        z = FILL_Z + pico + k * 0.006
        pieza("cilindro", material, (r * math.cos(a), r * math.sin(a), z), (radio, radio, grosor),
              (rng.uniform(-inclin, inclin), rng.uniform(-inclin, inclin), rng.uniform(0, 6.3)), seg=32)


def aguacate(sector, n=7, seed=5):
    """Abanico de láminas de aguacate (media luna con piel)."""
    rng = random.Random(seed)
    a0, a1, r0, r1 = sector
    pulpa = mat("aguacate", "#C8D66A", rough=0.35, var="#9DB848", sss=0.1)
    piel = mat("aguacate-piel", "#2F4A1C", rough=0.5)
    ca = (a0 + a1) / 2
    rc = (r0 + r1) / 2
    for k in range(n):
        t = (k - (n - 1) / 2) / n
        a = ca + t * (a1 - a0) * 0.9
        pos = Vector((rc * math.cos(a), rc * math.sin(a), FILL_Z + 0.07 + k * 0.004))
        rot = (math.radians(rng.uniform(-6, 6)) + 0.2, 0, a + math.pi / 2)
        pieza("media", pulpa, pos, (0.42, 0.19, 0.035), rot, seg=32)
        pieza("media", piel, pos - Vector((0, 0, 0.007)), (0.44, 0.205, 0.03), rot, seg=32)


def hojas(sector, n, colores, seed=6, tam=0.16, pico=0.05):
    rng = random.Random(seed)
    a0, a1, r0, r1 = sector
    mats = [mat(f"hoja{c}", c, rough=0.45, var="#3F6B23", sss=0.15) for c in colores]
    for k in range(n):
        a, r = en_sector(a0, a1, r0, r1, rng)
        z = altura(r, a, a0, a1, r0, r1, pico) + rng.uniform(0, 0.05)
        s = tam * rng.uniform(0.7, 1.2)
        pieza("esfera", rng.choice(mats), (r * math.cos(a), r * math.sin(a), z), (s, s * 0.55, 0.012),
              (rng.uniform(-0.6, 0.6), rng.uniform(-0.6, 0.6), rng.uniform(0, 6.3)), u=12, v=6)


def cilantro(n, seed=7, r_max=0.85):
    rng = random.Random(seed)
    m = mat("cilantro", "#3E7A2A", rough=0.5, sss=0.2)
    for k in range(n):
        a = rng.uniform(0, math.tau)
        r = math.sqrt(rng.uniform(0, 1)) * r_max
        s = rng.uniform(0.025, 0.04)
        pieza("esfera", m, (r * math.cos(a), r * math.sin(a), FILL_Z + 0.16 + rng.uniform(0, 0.04)), (s, s * 0.8, 0.006),
              (rng.uniform(-0.5, 0.5), rng.uniform(-0.5, 0.5), rng.uniform(0, 6.3)), u=8, v=4)


def semillas(n, color="#1E1A14", seed=8, r_max=0.8):
    rng = random.Random(seed)
    m = mat(f"semilla{color}", color, rough=0.4)
    for k in range(n):
        a = rng.uniform(0, math.tau)
        r = math.sqrt(rng.uniform(0, 1)) * r_max
        s = 0.011
        pieza("esfera", m, (r * math.cos(a), r * math.sin(a), FILL_Z + 0.17 + rng.uniform(0, 0.03)), (s * 1.4, s, s * 0.7),
              (0, 0, rng.uniform(0, 6.3)), u=6, v=4)


def chorrito(color, seed=9, lineas=5, ancho=1.25):
    """Salsa: hilos en zigzag sobre el centro del bowl."""
    rng = random.Random(seed)
    cu = bpy.data.curves.new("salsa", "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = 0.013
    cu.bevel_resolution = 3
    giro = rng.uniform(0, math.pi)
    sp = cu.splines.new("NURBS")
    pts = lineas * 2 + 2
    sp.points.add(pts - 1)
    for k in range(pts):
        y = -ancho / 2 + ancho * k / (pts - 1)
        x = (0.42 if k % 2 else -0.42) * (1 - abs(y) / ancho) + rng.uniform(-0.05, 0.05)
        xr, yr = x * math.cos(giro) - y * math.sin(giro), x * math.sin(giro) + y * math.cos(giro)
        sp.points[k].co = (xr, yr, FILL_Z + 0.2 + rng.uniform(0, 0.02), 1)
    sp.use_endpoint_u = True
    sp.order_u = 3
    o = bpy.data.objects.new("salsa", cu)
    bpy.context.collection.objects.link(o)
    cu.materials.append(mat(f"salsa{color}", color, rough=0.15, clear=0.6))
    return o


# ---------------------------------------------------------------- recetas
def S(a0, a1, r0=0.18, r1=0.95):
    return (math.radians(a0), math.radians(a1), r0, r1)


def receta(nombre):
    if nombre == "lulo-lima":
        granos(S(195, 292, 0.12, 1.0), 2600, ["#D8C08E", "#C9A26B", "#E6D5AE", "#9E5B45"], tam=0.026, pico=0.14, seed=11)  # quinoa
        tiras(S(292, 382, 0.15, 0.98), 14, "#EBC995", "#A8692E", largo=0.42, ancho=0.15, alto=0.09, pico=0.12, seed=12)  # pollo
        aguacate(S(18, 92, 0.2, 0.95), n=8)
        rodajas(S(92, 150, 0.3, 0.88), 6, mat_lulo(), radio=0.19, grosor=0.03, seed=13, pico=0.1)
        bolitas(S(150, 195, 0.2, 0.98), 18, ["#D7262E", "#E84A2E"], radio=0.085, pico=0.1, seed=14, rough=0.2, sss=0.1)
        hojas(S(0, 360, 0.75, 1.02), 70, ["#5E8C31", "#7FAE45", "#4C7A26"], seed=15, tam=0.2, pico=0.02)
        chorrito("#E4E35A", seed=16)
        cilantro(70)
        semillas(120, "#F1E6C8")
    elif nombre == "paisa-ligero":
        granos(S(195, 295, 0.12, 1.0), 1500, ["#B08A55", "#9E7745", "#C2A06C"], tam=0.03, alargado=2.0, pico=0.14, seed=21)  # arroz integral
        bolitas(S(295, 392, 0.12, 1.0), 220, ["#6B2A20", "#7E3426", "#5A2219"], radio=0.055, achatar=0.7, pico=0.12, seed=22, rough=0.35)  # fríjol
        rodajas(S(32, 108, 0.3, 0.9), 7, mat("maduro", "#E08A2A", rough=0.35, var="#A8521A", bump=0.2), radio=0.2, grosor=0.035, seed=23, pico=0.1)
        granos(S(108, 152, 0.2, 0.95), 600, ["#C9302C", "#E04E2A", "#F2C04E"], tam=0.032, pico=0.12, seed=24, rough=0.25, tipo="cubo")  # hogao
        bolitas(S(152, 195, 0.15, 1.0), 120, ["#D9A441", "#C98E33"], radio=0.05, pico=0.1, seed=25, rough=0.7)  # garbanzo
        hojas(S(0, 360, 0.8, 1.02), 50, ["#5E8C31", "#7FAE45"], seed=26, tam=0.2, pico=0.02)
        cilantro(80)
    elif nombre == "pacifico":
        granos(S(195, 295, 0.12, 1.0), 1600, ["#F6F0E2", "#ECE3CF", "#FFFFFF"], tam=0.03, alargado=2.0, pico=0.14, seed=31)  # arroz de coco
        tiras(S(295, 390, 0.15, 0.98), 9, "#F08A5D", "#E46B40", largo=0.42, ancho=0.17, alto=0.09, pico=0.12, seed=32, rough=0.35)  # trucha
        tiras(S(30, 108, 0.2, 0.98), 40, "#B8CF62", "#94B347", largo=0.3, ancho=0.04, alto=0.04, pico=0.1, seed=33, rough=0.3)  # mango biche
        bolitas(S(108, 150, 0.2, 0.95), 40, ["#E63946", "#C1121F"], radio=0.04, pico=0.1, seed=34, rough=0.2)  # ají dulce
        hojas(S(150, 195, 0.15, 1.0), 45, ["#4F7A28", "#6B9A35"], seed=35, tam=0.18, pico=0.08)
        hojas(S(0, 360, 0.8, 1.02), 40, ["#5E8C31", "#7FAE45"], seed=37, tam=0.2, pico=0.02)
        chorrito("#F3EBD3", seed=36)
        semillas(140, "#1E1A14")
        cilantro(50)
    elif nombre == "res-hogao":
        tiras(S(195, 295, 0.12, 1.0), 160, "#7A3322", "#4E1E14", largo=0.22, ancho=0.035, alto=0.03, pico=0.14, seed=41, rough=0.6)  # res desmechada
        bolitas(S(295, 380, 0.15, 1.0), 26, ["#F2C14E", "#E8B23A"], radio=0.085, pico=0.1, seed=42, rough=0.4)  # papa criolla
        granos(S(20, 80, 0.15, 1.0), 700, ["#D7E6B8", "#B8D8A8", "#8E5B9E"], tam=0.032, alargado=3.0, pico=0.12, seed=43, rough=0.4)  # repollo
        aguacate(S(80, 150, 0.2, 0.95), n=7, seed=44)
        granos(S(150, 195, 0.2, 0.95), 600, ["#C9302C", "#E04E2A"], tam=0.032, pico=0.12, seed=45, rough=0.25, tipo="cubo")  # hogao
        hojas(S(0, 360, 0.8, 1.02), 45, ["#5E8C31", "#7FAE45"], seed=46, tam=0.2, pico=0.02)
        cilantro(70)
    else:
        raise SystemExit(f"Variante desconocida: {nombre}")


# ---------------------------------------------------------------- render
def preparar(vista):
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        for tipo in ("OPTIX", "CUDA"):
            try:
                prefs.compute_device_type = tipo
                prefs.get_devices()
                if any(d.type == tipo for d in prefs.devices):
                    for d in prefs.devices:
                        d.use = d.type == tipo
                    sc.cycles.device = "GPU"
                    break
            except TypeError:
                continue
    except Exception as e:  # noqa: BLE001
        print("GPU no disponible:", e)
    sc.cycles.samples = MUESTRAS
    sc.cycles.use_denoising = True
    sc.render.film_transparent = True
    sc.render.resolution_x = RES
    sc.render.resolution_y = RES
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA"
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast" if "AgX - Medium High Contrast" in [
        i.identifier for i in bpy.types.ColorManagedViewSettings.bl_rna.properties["look"].enum_items] else "None"

    world = bpy.data.worlds.new("mundo")
    sc.world = world
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = hexrgb("#F6F1E4")
    bg.inputs["Strength"].default_value = 0.55

    sol = bpy.data.lights.new("sol", "SUN")
    sol.energy = 3.4
    sol.angle = math.radians(14)
    sol.color = (1.0, 0.96, 0.9)
    so = bpy.data.objects.new("sol", sol)
    so.rotation_euler = Euler((math.radians(38), math.radians(-18), math.radians(-35)))
    bpy.context.collection.objects.link(so)

    area = bpy.data.lights.new("relleno", "AREA")
    area.energy = 260
    area.size = 4
    ao = bpy.data.objects.new("relleno", area)
    ao.location = (3.5, 3, 4)
    ao.rotation_euler = (Vector((0, 0, 0.4)) - ao.location).to_track_quat("-Z", "Y").to_euler()
    bpy.context.collection.objects.link(ao)

    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=8)
    piso = obj_de_bmesh("piso", bm, mat("piso", "#FFFFFF"), smooth=False)
    piso.is_shadow_catcher = True

    cam = bpy.data.cameras.new("cam")
    co = bpy.data.objects.new("cam", cam)
    bpy.context.collection.objects.link(co)
    sc.camera = co
    if vista == "cenital":
        cam.lens = 100
        co.location = (0, 0, 9.2)
        co.rotation_euler = (0, 0, 0)
    else:
        cam.lens = 70
        d = 8.8
        el = math.radians(38)
        co.location = (0, -d * math.cos(el), d * math.sin(el) + 0.2)
        co.rotation_euler = (Vector((0, 0, 0.35)) - co.location).to_track_quat("-Z", "Y").to_euler()


if __name__ == "__main__" and "escenas.py" not in " ".join(sys.argv):
  for nombre in variantes or ["lulo-lima"]:
      limpiar()
      _mats.clear()
      _mallas.clear()
      preparar(VISTA)
      bowl()
      receta(nombre)
      sc = bpy.context.scene
      sc.render.filepath = f"{OUT}/{nombre}-{VISTA}.png"
      bpy.ops.render.render(write_still=True)
      print("RENDER", sc.render.filepath)
