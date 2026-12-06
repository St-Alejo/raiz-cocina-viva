"""Modelos low-poly para la web (glTF binario). Blender 5.x en background, sin texturas procedurales:
colores planos por material, que es lo que glTF conserva.

Uso: blender -b -P assets-src/blender/glb.py -- <salida_dir> bowl|ciudad|lonchera

Cada pieza se guarda también como .blend propio en la misma carpeta (para retocar sin tocar otras
escenas). Nombres de nodo estables: la web los busca por nombre.
"""
import bpy
import bmesh
import math
import random
import sys
from mathutils import Vector, Matrix, noise

argv = sys.argv[sys.argv.index("--") + 1 :]
OUT, QUE = argv[0], argv[1]


# ---------------------------------------------------------------- utilidades
def limpiar():
    bpy.ops.wm.read_factory_settings(use_empty=True)


_mats = {}


def mat(nombre, hexa, rough=0.6, metal=0.0, emis=None):
    if nombre in _mats:
        return _mats[nombre]
    m = bpy.data.materials.new(nombre)
    bsdf = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    h = hexa.lstrip("#")
    srgb = [int(h[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb]
    bsdf.inputs["Base Color"].default_value = (*lin, 1)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    if emis:
        bsdf.inputs["Emission Color"].default_value = (*lin, 1)
        bsdf.inputs["Emission Strength"].default_value = emis
    _mats[nombre] = m
    return m


def objeto(nombre, bm, material, smooth=False, padre=None):
    me = bpy.data.meshes.new(nombre)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = smooth
    me.materials.append(material)
    o = bpy.data.objects.new(nombre, me)
    bpy.context.collection.objects.link(o)
    if padre:
        o.parent = padre
    return o


def vacio(nombre, loc=(0, 0, 0), padre=None):
    o = bpy.data.objects.new(nombre, None)
    o.location = loc
    bpy.context.collection.objects.link(o)
    if padre:
        o.parent = padre
    return o


def transformar(bm, verts, loc=(0, 0, 0), escala=(1, 1, 1), rot=(0, 0, 0)):
    m = Matrix.Translation(loc) @ Matrix.Rotation(rot[2], 4, "Z") @ Matrix.Rotation(rot[1], 4, "Y") @ Matrix.Rotation(rot[0], 4, "X") @ Matrix.Diagonal((*escala, 1))
    bmesh.ops.transform(bm, matrix=m, verts=verts)


def esfera(bm, loc, escala, rot=(0, 0, 0), u=12, v=8):
    r = bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=1)
    transformar(bm, r["verts"], loc, escala, rot)
    return r["verts"]


def cubo(bm, loc, escala, rot=(0, 0, 0)):
    r = bmesh.ops.create_cube(bm, size=2)
    transformar(bm, r["verts"], loc, escala, rot)
    return r["verts"]


def cilindro(bm, loc, escala, rot=(0, 0, 0), seg=16):
    r = bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=1, radius2=1, depth=2)
    transformar(bm, r["verts"], loc, escala, rot)
    return r["verts"]


def torno(bm, perfil, pasos=48):
    vs = [bm.verts.new((r, 0, z)) for r, z in perfil]
    for a, b in zip(vs, vs[1:]):
        bm.edges.new((a, b))
    bmesh.ops.spin(bm, geom=bm.verts[:] + bm.edges[:], angle=math.tau, steps=pasos, axis=(0, 0, 1), cent=(0, 0, 0))
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5)


def exportar(nombre, animaciones=False):
    bpy.ops.wm.save_as_mainfile(filepath=f"{OUT}/{nombre}.blend")
    bpy.ops.export_scene.gltf(
        filepath=f"{OUT}/{nombre}.glb",
        export_format="GLB",
        export_apply=True,
        export_animations=animaciones,
        # Un solo clip con el nombre de la escena («abrir»), no uno por objeto.
        export_animation_mode="SCENE",
        export_yup=True,
        export_extras=False,
        export_cameras=False,
        export_lights=False,
    )
    print("GLB", f"{OUT}/{nombre}.glb")


# ---------------------------------------------------------------- bowl (hero)
def bowl():
    rng = random.Random(7)
    raiz = vacio("bowl")
    # Cuenco de cerámica crema con borde lima (§2 paleta)
    bm = bmesh.new()
    torno(bm, [(0.0, 0.0), (0.55, 0.0), (0.6, 0.04), (0.92, 0.3), (1.08, 0.58), (1.12, 0.62), (1.06, 0.62), (0.88, 0.36), (0.55, 0.12), (0.0, 0.1)], 64)
    objeto("ceramica", bm, mat("ceramica", "#F3EBDD", 0.35), smooth=True, padre=raiz)
    bm = bmesh.new()
    r = bmesh.ops.create_circle(bm, cap_ends=False, segments=64, radius=1.1)
    bmesh.ops.extrude_edge_only(bm, edges=bm.edges[:])
    for v in bm.verts:
        if v not in r["verts"]:
            v.co = Vector((v.co.x * 0.965, v.co.y * 0.965, 0))
    transformar(bm, bm.verts[:], (0, 0, 0.625))
    objeto("borde", bm, mat("borde", "#D4E445", 0.5), padre=raiz)

    def grupo(nombre, color, rough=0.55, smooth=False, ancla=(0, 0, 0.6)):
        n = vacio(nombre, ancla, padre=raiz)
        return n, bmesh.new(), mat(nombre, color, rough), smooth

    def cerrar(n, bm, m, smooth=False):
        # Geometría relativa al nodo: así el nodo es el ancla de los chips.
        transformar(bm, bm.verts[:], tuple(-c for c in n.location))
        o = objeto(f"{n.name}-malla", bm, m, smooth=smooth, padre=n)
        return o

    # Quinoa: montículo grumoso (un sector de 140°)
    n, bm, m, s = grupo("quinoa", "#E8D9A8", 0.85, ancla=(-0.35, -0.3, 0.6))
    vs = esfera(bm, (-0.35, -0.3, 0.42), (0.55, 0.5, 0.2), u=24, v=12)
    for v in vs:
        v.co.z += 0.035 * noise.noise(v.co * 9)
    cerrar(n, bm, m, True)
    # Aguacate en dos mitades con hueso
    n, bm, m, s = grupo("aguacate", "#B9D36C", 0.5, ancla=(0.45, 0.25, 0.62))
    for k, (x, y, a) in enumerate([(0.38, 0.18, 0.4), (0.6, 0.42, 1.1)]):
        esfera(bm, (x, y, 0.56), (0.3, 0.19, 0.08), (0, 0, a), u=18, v=8)
    cerrar(n, bm, m, True)
    n2, bm, m, s = grupo("aguacate-piel", "#2F4A1E", 0.6, ancla=(0.45, 0.25, 0.6))
    for x, y, a in [(0.38, 0.18, 0.4), (0.6, 0.42, 1.1)]:
        esfera(bm, (x, y, 0.53), (0.32, 0.21, 0.07), (0, 0, a), u=18, v=8)
    cerrar(n2, bm, m, True)
    n2, bm, m, s = grupo("aguacate-hueso", "#7A4A26", 0.4, ancla=(0.4, 0.2, 0.63))
    esfera(bm, (0.4, 0.2, 0.62), (0.08, 0.08, 0.06), u=12, v=8)
    cerrar(n2, bm, m, True)
    # Lulo en rodajas (pulpa verde-amarilla, piel naranja)
    n, bm, m, s = grupo("lulo", "#E9C64A", 0.45, ancla=(-0.45, 0.45, 0.66))
    for x, y, rx in [(-0.62, 0.36, 0.3), (-0.4, 0.55, -0.2), (-0.25, 0.32, 0.15)]:
        cilindro(bm, (x, y, 0.62), (0.16, 0.16, 0.025), (rx, 0.2, 0), seg=18)
    cerrar(n, bm, m, True)
    n2, bm, m, s = grupo("lulo-piel", "#F08A2B", 0.5, ancla=(-0.45, 0.45, 0.62))
    for x, y, rx in [(-0.62, 0.36, 0.3), (-0.4, 0.55, -0.2), (-0.25, 0.32, 0.15)]:
        cilindro(bm, (x, y, 0.615), (0.175, 0.175, 0.02), (rx, 0.2, 0), seg=18)
    cerrar(n2, bm, m, True)
    # Pollo a la plancha en tiras
    n, bm, m, s = grupo("pollo", "#D9A066", 0.7, ancla=(0.2, -0.45, 0.62))
    for k in range(5):
        a = -0.5 + k * 0.08
        cubo(bm, (0.05 + k * 0.1, -0.5 + k * 0.05, 0.6), (0.06, 0.24, 0.035), (0.1, 0.05, a))
    cerrar(n, bm, m)
    n2, bm, m, s = grupo("pollo-marcas", "#8A5A2E", 0.7, ancla=(0.2, -0.45, 0.64))
    for k in range(5):
        a = -0.5 + k * 0.08
        cubo(bm, (0.05 + k * 0.1, -0.5 + k * 0.05, 0.636), (0.062, 0.02, 0.004), (0.1, 0.05, a + 0.6))
    cerrar(n2, bm, m)
    # Tomate cherry
    n, bm, m, s = grupo("tomate", "#D7262E", 0.25, ancla=(0.72, -0.1, 0.64))
    for x, y in [(0.72, -0.12), (0.78, 0.05), (0.62, -0.25)]:
        esfera(bm, (x, y, 0.62), (0.085, 0.085, 0.08), u=14, v=10)
    cerrar(n, bm, m, True)
    # Hojas (espinaca) asomando al borde
    n, bm, m, s = grupo("hojas", "#3E7A2A", 0.55, ancla=(-0.1, 0.75, 0.6))
    for k in range(9):
        a = math.radians(40 + k * 14)
        rr = 0.82 + rng.uniform(-0.04, 0.04)
        esfera(bm, (rr * math.cos(a), rr * math.sin(a), 0.58), (0.22, 0.1, 0.012), (0.25, 0, a + 1.4), u=10, v=4)
    cerrar(n, bm, m, True)
    # Maíz desgranado
    n, bm, m, s = grupo("maiz", "#F2C14E", 0.4, ancla=(0.1, 0.05, 0.64))
    for k in range(26):
        cubo(bm, (0.1 + rng.uniform(-0.12, 0.12), 0.05 + rng.uniform(-0.12, 0.12), 0.6 + rng.uniform(0, 0.04)), (0.025, 0.022, 0.02), (0, 0, rng.uniform(0, 3)))
    cerrar(n, bm, m)
    # Mango en cubos
    n, bm, m, s = grupo("mango", "#F6A623", 0.35, ancla=(0.35, -0.05, 0.64))
    for k in range(7):
        cubo(bm, (0.33 + rng.uniform(-0.1, 0.1), -0.02 + rng.uniform(-0.12, 0.08), 0.62), (0.045, 0.045, 0.04), (rng.uniform(0, 0.4), rng.uniform(0, 0.4), rng.uniform(0, 3)))
    cerrar(n, bm, m)
    # Cilantro picado
    n, bm, m, s = grupo("cilantro", "#5FA33A", 0.5, ancla=(0, 0, 0.66))
    for k in range(40):
        a = rng.uniform(0, math.tau)
        rr = math.sqrt(rng.uniform(0, 1)) * 0.75
        esfera(bm, (rr * math.cos(a), rr * math.sin(a), 0.66 + rng.uniform(0, 0.02)), (0.03, 0.022, 0.004), (0, 0, rng.uniform(0, 3)), u=6, v=3)
    cerrar(n, bm, m)
    exportar("bowl")


# ---------------------------------------------------------------- ciudad (mapa de cobertura)
ESC = 0.12  # 1 unidad del mapa plano (0–100) = 0,12 m


def mapa(x, y):
    """Del mapa SVG (0–100, y hacia abajo) a Blender (glTF z = y del mapa)."""
    return ((x - 50) * ESC, -(y - 50) * ESC)


def rio_x(y):
    # La misma curva que el SVG de cobertura, aproximada.
    return 57 + 3 * math.sin(y / 100 * math.tau * 1.3) - (100 - y) * 0.05


def ciudad():
    rng = random.Random(11)
    raiz = vacio("ciudad")
    # Suelo del valle (plano) y cerros a oriente y occidente
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=6.6)
    objeto("valle", bm, mat("valle", "#DCE5C8", 0.95), padre=raiz)
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=72, y_segments=48, size=6.6)
    for v in bm.verts:
        lado = abs(v.co.x / ESC)
        sube = max(0.0, (lado - 31) / 19)
        v.co.z = sube ** 1.3 * 1.6 * (0.8 + 0.4 * noise.noise(Vector((v.co.x * 0.6, v.co.y * 0.6, 0)))) - 0.01
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if all(vv.co.z <= 0 for vv in f.verts)], context="FACES")
    objeto("cerros", bm, mat("cerros", "#2E6B3C", 0.9), smooth=True, padre=raiz)
    # Río Medellín
    bm = bmesh.new()
    pts = [(rio_x(y), y) for y in range(-6, 107, 4)]
    prev = None
    for (x, y) in pts:
        bx, by = mapa(x, y)
        a = bm.verts.new((bx - 0.09, by, 0.012))
        b = bm.verts.new((bx + 0.09, by, 0.012))
        if prev:
            bm.faces.new((prev[0], prev[1], b, a))
        prev = (a, b)
    objeto("rio", bm, mat("rio", "#7FB7A6", 0.2), padre=raiz)
    # Metro elevado: viaducto junto al río
    bm = bmesh.new()
    for y in range(-4, 105, 5):
        bx, by = mapa(rio_x(y) + 2.4, y)
        cilindro(bm, (bx, by, 0.12), (0.018, 0.018, 0.12), seg=6)
    for y0, y1 in zip(range(-4, 105, 5), range(1, 110, 5)):
        x0, z0 = mapa(rio_x(y0) + 2.4, y0)
        x1, z1 = mapa(rio_x(y1) + 2.4, y1)
        mid = ((x0 + x1) / 2, (z0 + z1) / 2, 0.25)
        ang = math.atan2(z1 - z0, x1 - x0)
        cubo(bm, mid, (math.dist((x0, z0), (x1, z1)) / 2 + 0.01, 0.035, 0.012), (0, 0, ang))
    objeto("metro", bm, mat("metro", "#A9B8AE", 0.6), padre=raiz)

    # Bloques: un grupo por zona (nodo con el id de la zona) + el resto de la ciudad.
    zonas = {"poblado": (66, 58, 13), "laureles": (36, 38, 12), "envigado": (72, 82, 11), "belen-sabaneta": (34, 70, 14)}
    cocina = (38.5, 41)
    grupos = {k: bmesh.new() for k in list(zonas) + ["resto"]}
    colocados = []
    intentos = 0
    while len(colocados) < 400 and intentos < 40000:
        intentos += 1
        x, y = rng.uniform(19, 82), rng.uniform(-4, 104)
        if abs(x - rio_x(y)) < 4.5 or math.dist((x, y), cocina) < 3.2:
            continue
        if any(math.dist((x, y), p) < 2.9 for p in colocados):
            continue
        colocados.append((x, y))
        zona = next((k for k, (zx, zy, r) in zonas.items() if math.dist((x, y), (zx, zy)) < r), "resto")
        bx, by = mapa(x, y)
        alto = rng.choice([0.1, 0.14, 0.18, 0.22, 0.3]) * (2.2 if zona == "poblado" and rng.random() < 0.4 else 1)
        w, d = rng.uniform(0.11, 0.16), rng.uniform(0.11, 0.16)
        cubo(grupos[zona], (bx, by, alto / 2), (w, d, alto / 2), (0, 0, rng.uniform(-0.2, 0.2)))
    tonos = {"resto": "#F3EBDD", "poblado": "#F6F0E2", "laureles": "#F6F0E2", "envigado": "#F6F0E2", "belen-sabaneta": "#F6F0E2"}
    for k, bmk in grupos.items():
        if k == "resto":
            objeto("bloques", bmk, mat("bloques", tonos[k], 0.8), padre=raiz)
        else:
            zx, zy, _ = zonas[k]
            bx, by = mapa(zx, zy)
            nodo = vacio(f"zona-{k}", (bx, by, 0), padre=raiz)
            transformar(bmk, bmk.verts[:], (-bx, -by, 0))
            # Material propio por zona: la web lo tiñe al llegar la cámara.
            objeto(f"zona-{k}-bloques", bmk, mat(f"zona-{k}", tonos[k], 0.8), padre=nodo)
    # La cocina de Raíz: bloque lima con techo selva
    bx, by = mapa(*cocina)
    nodo = vacio("cocina", (bx, by, 0), padre=raiz)
    bm = bmesh.new()
    cubo(bm, (0, 0, 0.16), (0.24, 0.18, 0.16))
    objeto("cocina-cuerpo", bm, mat("cocina", "#D4E445", 0.5), padre=nodo)
    bm = bmesh.new()
    cubo(bm, (0, 0, 0.335), (0.25, 0.19, 0.02))
    cilindro(bm, (0.12, 0.07, 0.42), (0.035, 0.035, 0.08), seg=8)
    objeto("cocina-techo", bm, mat("selva", "#10241A", 0.6), padre=nodo)
    # Moto de reparto con lonchera (se anima en la web sobre la ruta)
    moto = vacio("moto", (bx + 0.3, by - 0.1, 0), padre=raiz)
    bm = bmesh.new()
    cubo(bm, (0, 0, 0.05), (0.06, 0.02, 0.02))
    cilindro(bm, (-0.05, 0, 0.03), (0.028, 0.028, 0.008), (math.pi / 2, 0, 0), seg=10)
    cilindro(bm, (0.05, 0, 0.03), (0.028, 0.028, 0.008), (math.pi / 2, 0, 0), seg=10)
    objeto("moto-cuerpo", bm, mat("selva", "#10241A"), padre=moto)
    bm = bmesh.new()
    cubo(bm, (-0.035, 0, 0.1), (0.032, 0.03, 0.03))
    objeto("moto-lonchera", bm, mat("lima", "#D4E445", 0.5), padre=moto)
    exportar("ciudad")


# ---------------------------------------------------------------- lonchera (A tu mesa)
def bloque(nombre, loc, size, bevel, material, padre=None, smooth=True):
    bm = bmesh.new()
    r = bmesh.ops.create_cube(bm, size=2)
    for v in bm.verts:
        v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
    bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=3, affect="EDGES")
    o = objeto(nombre, bm, material, smooth=smooth, padre=padre)
    o.location = loc
    return o


def lonchera():
    raiz = vacio("lonchera")
    lima = mat("tela", "#D4E445", 0.9)
    selva = mat("selva", "#10241A", 0.6)
    bloque("cuerpo", (0, 0, 0.55), (0.75, 0.48, 0.55), 0.12, lima, raiz)
    # Bisagra al borde trasero: la tapa gira sobre X.
    bisagra = vacio("bisagra", (0, 0.48, 1.1), padre=raiz)
    tapa = bloque("tapa", (0, -0.48, 0.05), (0.76, 0.49, 0.06), 0.05, mat("tapa", "#C3D33A", 0.85), bisagra)
    bloque("cremallera", (0, -0.96, 0.02), (0.74, 0.015, 0.015), 0.006, selva, bisagra, smooth=False)
    # Asa de tela
    bm = bmesh.new()
    pts = [(-0.3 + 0.6 * t / 10, 0, 0.1 + 0.28 * math.sin(math.pi * t / 10)) for t in range(11)]
    for (a, b) in zip(pts, pts[1:]):
        mid = Vector(((a[0] + b[0]) / 2, -0.48 + (a[1] + b[1]) / 2, (a[2] + b[2]) / 2))
        ang = math.atan2(b[2] - a[2], b[0] - a[0])
        cubo(bm, tuple(mid), (math.dist(a, b) / 2 + 0.01, 0.06, 0.022), (0, -ang, 0))
    objeto("asa", bm, selva, padre=bisagra)
    # Parche con el brote (frente)
    bm = bmesh.new()
    cilindro(bm, (0, -0.485, 0.6), (0.2, 0.2, 0.01), (math.pi / 2, 0, 0), seg=40)
    objeto("parche", bm, selva, padre=raiz)
    bm = bmesh.new()
    for sx, ang in ((-1, 0.6), (1, -0.55)):
        esfera(bm, (sx * 0.07, -0.5, 0.64), (0.09, 0.006, 0.042), (0, ang, 0), u=16, v=6)
    cubo(bm, (0, -0.5, 0.54), (0.01, 0.006, 0.07))
    objeto("brote", bm, lima, padre=raiz)
    # Tres envases de vidrio con comida, dentro; suben al abrir
    vidrio = mat("vidrio", "#E8F1EC", 0.08)
    comidas = ["#E9C64A", "#7A3322", "#F08A5D"]
    for k, (c, x) in enumerate(zip(comidas, (-0.42, 0, 0.42))):
        env = vacio(f"envase-{k + 1}", (x, 0, 0.62), padre=raiz)
        bloque(f"envase-{k + 1}-vidrio", (0, 0, 0), (0.18, 0.36, 0.2), 0.05, vidrio, env)
        bloque(f"envase-{k + 1}-comida", (0, 0, 0.02), (0.15, 0.32, 0.15), 0.04, mat(f"comida-{k}", c, 0.6), env)
        bloque(f"envase-{k + 1}-tapa", (0, 0, 0.22), (0.19, 0.37, 0.03), 0.015, mat("tapa-envase", "#1B3A2A", 0.4), env)

    # Clip «abrir»: 0–1,2 s la tapa gira 110°, 0,6–1,6 s los envases suben y se abren en abanico.
    sc = bpy.context.scene
    sc.render.fps = 30
    bisagra.rotation_mode = "XYZ"
    for f, ang in ((1, 0), (37, math.radians(-112))):
        bisagra.rotation_euler = (ang, 0, 0)
        bisagra.keyframe_insert("rotation_euler", frame=f)
    for k in range(3):
        env = bpy.data.objects[f"envase-{k + 1}"]
        base = env.location.copy()
        env.location = base
        env.keyframe_insert("location", frame=19 + k * 3)
        env.location = base + Vector((0, -0.08, 0.78 + 0.1 * (k == 1)))
        env.rotation_euler = (0, (k - 1) * -0.22, 0)
        env.keyframe_insert("location", frame=49 + k * 3)
        env.keyframe_insert("rotation_euler", frame=49 + k * 3)
        env.rotation_euler = (0, 0, 0)
        env.keyframe_insert("rotation_euler", frame=19 + k * 3)
    sc.name = "abrir"
    sc.frame_start, sc.frame_end = 1, 58
    exportar("lonchera", animaciones=True)


limpiar()
{"bowl": bowl, "ciudad": ciudad, "lonchera": lonchera}[QUE]()
