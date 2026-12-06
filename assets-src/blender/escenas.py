"""Lonchera de Raíz y olla de hogao (póster de la cocina). Blender 5.x en background.

Uso: blender -b -P assets-src/blender/escenas.py -- <salida_dir> lonchera|olla|olla-video [--muestras N] [--res N]

«olla-video» renderiza un bucle de 96 cuadros (4 s a 24 fps) con la cuchara removiendo; los PNG se
unen con ffmpeg en MP4/WebM para la sección «La cocina».
"""
import bpy
import bmesh
import math
import random
import sys
from mathutils import Vector

sys.path.insert(0, __file__.rsplit("\\", 1)[0].rsplit("/", 1)[0])
import bowls as B  # noqa: E402  (reutiliza materiales y primitivos)

argv = sys.argv[sys.argv.index("--") + 1 :]
OUT, QUE = argv[0], argv[1]
MUESTRAS = int(argv[argv.index("--muestras") + 1]) if "--muestras" in argv else 128
RES = int(argv[argv.index("--res") + 1]) if "--res" in argv else 1400


def caja_redonda(nombre, size, bevel, material, sub=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
    bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=4, affect="EDGES")
    o = B.obj_de_bmesh(nombre, bm, material)
    if sub:
        m = o.modifiers.new("sub", "SUBSURF")
        m.levels = m.render_levels = sub
    return o


def tela(color, var):
    m = B.mat(f"tela{color}", color, rough=0.9, var=var, bump=0.25)
    nt = m.node_tree
    tex = next(n for n in nt.nodes if n.type == "TEX_NOISE")
    tex.inputs["Scale"].default_value = 140.0
    return m


def vidrio():
    m = bpy.data.materials.new("vidrio")
    bsdf = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = (0.95, 0.98, 0.96, 1)
    bsdf.inputs["Roughness"].default_value = 0.05
    bsdf.inputs["Transmission Weight"].default_value = 1.0
    bsdf.inputs["IOR"].default_value = 1.45
    return m


def brote(x, y, z, escala, material, rot_x=math.pi / 2):
    """Las dos hojas del logo como piezas planas."""
    for sx, ang in ((-1, 0.55), (1, -0.5)):
        o = B.pieza("esfera", material, (x + sx * 0.11 * escala, y, z + 0.1 * escala), (0.2 * escala, 0.012, 0.09 * escala), (rot_x, ang, 0), u=24, v=8)
        o.rotation_euler = (0, sx * 0.55, 0)
        o.scale = (0.21 * escala, 0.01, 0.1 * escala)
    tallo = B.pieza("cilindro", material, (x, y, z - 0.08 * escala), (0.014 * escala, 0.014 * escala, 0.13 * escala), (0, 0, 0), seg=12)
    return tallo


def lonchera():
    lima = tela("#D4E445", "#B9CC33")
    selva = B.mat("selva", "#10241A", rough=0.7)
    cuerpo = caja_redonda("lonchera", (1.5, 0.95, 1.15), 0.18, lima)
    cuerpo.location = (0, 0, 0.6)
    # tapa con cremallera
    tapa = caja_redonda("tapa", (1.52, 0.97, 0.12), 0.06, B.mat("tapa", "#C3D33A", rough=0.85, var="#A9BB2C", bump=0.2))
    tapa.location = (0, 0, 1.2)
    zip_ = caja_redonda("cremallera", (1.48, 0.03, 0.03), 0.01, selva, sub=0)
    zip_.location = (0, -0.47, 1.18)
    # asa
    bm = bmesh.new()
    bmesh.ops.create_circle(bm, segments=48, radius=0.42)
    cu = bpy.data.curves.new("asa", "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = 0.045
    cu.bevel_resolution = 4
    sp = cu.splines.new("BEZIER")
    sp.bezier_points.add(2)
    for p, co in zip(sp.bezier_points, [(-0.45, 0, 1.24), (0, 0, 1.68), (0.45, 0, 1.24)]):
        p.co = co
        p.handle_left_type = p.handle_right_type = "AUTO"
    asa = bpy.data.objects.new("asa", cu)
    bpy.context.collection.objects.link(asa)
    cu.materials.append(selva)
    bm.free()
    # parche con el brote
    parche = B.pieza("cilindro", selva, (0, -0.49, 0.62), (0.3, 0.3, 0.012), (math.pi / 2, 0, 0), seg=64)
    hoja = B.mat("brote", "#D4E445", rough=0.5)
    for sx, ang in ((-1, 0.6), (1, -0.55)):
        h = B.pieza("esfera", hoja, (sx * 0.09, -0.505, 0.66), (0.13, 0.008, 0.06), (0, ang, 0), u=24, v=8)
    B.pieza("cilindro", hoja, (0, -0.505, 0.52), (0.016, 0.008, 0.1), (math.pi / 2, 0, 0), seg=12)
    # envases de vidrio con comida
    v = vidrio()
    tapa_m = B.mat("tapa-envase", "#1B3A2A", rough=0.4)
    comidas = [("#E9C46A", "#B0533A"), ("#7A3322", "#F2C14E"), ("#F6F0E2", "#F08A5D")]
    posiciones = [(1.32, -0.55, 0.0), (1.05, -1.25, 0.0), (1.95, -1.0, 0.0)]
    for (c1, c2), (x, y, z) in zip(comidas, posiciones):
        frasco = caja_redonda("envase", (0.62, 0.46, 0.3), 0.08, v)
        frasco.location = (x, y, 0.15)
        comida = caja_redonda("comida", (0.54, 0.38, 0.18), 0.06, B.mat(f"c{c1}", c1, rough=0.6, var=c2, bump=0.5))
        comida.location = (x, y, 0.12)
        tp = caja_redonda("tapa", (0.64, 0.48, 0.05), 0.02, tapa_m)
        tp.location = (x, y, 0.33)


def olla():
    rng = random.Random(3)
    sc = bpy.context.scene
    sc.render.film_transparent = False
    bpy.data.objects.remove(bpy.data.objects["piso"])
    mesa = B.mat("mesa", "#3B2A1E", rough=0.7, var="#2A1D14", bump=0.15)
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=6)
    B.obj_de_bmesh("mesa", bm, mesa, smooth=False)
    esmalte = B.mat("esmalte", "#1B3A2A", rough=0.25)
    perfil = [(0.0, 0.02), (1.0, 0.02), (1.05, 0.08), (1.05, 0.7), (1.1, 0.74), (1.0, 0.74), (0.97, 0.7), (0.97, 0.12), (0.0, 0.1)]
    bm = bmesh.new()
    vs = [bm.verts.new((r, 0, z)) for r, z in perfil]
    for a, b in zip(vs, vs[1:]):
        bm.edges.new((a, b))
    bmesh.ops.spin(bm, geom=bm.verts[:] + bm.edges[:], angle=math.tau, steps=96, axis=(0, 0, 1), cent=(0, 0, 0))
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5)
    o = B.obj_de_bmesh("olla", bm, esmalte)
    m = o.modifiers.new("sub", "SUBSURF")
    m.levels = m.render_levels = 2
    for sx in (-1, 1):
        B.pieza("cubo", esmalte, (sx * 1.22, 0, 0.62), (0.2, 0.09, 0.05), (0, 0, 0), bevel=0.4)
    # hogao: base y trocitos
    base = B.pieza("cilindro", B.mat("salsa", "#B8321F", rough=0.25, var="#D9502A", bump=0.4), (0, 0, 0.5), (0.97, 0.97, 0.04), seg=64)
    colores = ["#C9302C", "#E04E2A", "#F2C04E", "#E9E2C8", "#3E7A2A"]
    mats = [B.mat(f"h{c}", c, rough=0.25) for c in colores]
    for k in range(1400):
        a = rng.uniform(0, math.tau)
        r = math.sqrt(rng.uniform(0, 1)) * 0.92
        s = rng.uniform(0.025, 0.045)
        B.pieza("cubo", rng.choices(mats, weights=[5, 4, 1, 2, 1])[0], (r * math.cos(a), r * math.sin(a), 0.55 + rng.uniform(0, 0.03)), (s, s, s * 0.7),
                (rng.uniform(0, 3), rng.uniform(0, 3), rng.uniform(0, 6)), bevel=0.3)
    # cuchara de palo
    madera = B.mat("madera", "#C08A52", rough=0.6, var="#9A6838", bump=0.2)
    cuchara = [
        B.pieza("esfera", madera, (0.35, -0.2, 0.62), (0.2, 0.13, 0.04), (0, 0, 0.6), u=24, v=12),
        B.pieza("cubo", madera, (1.25, 0.37, 0.8), (0.95, 0.045, 0.03), (0, -0.2, 0.6), bevel=0.4),
    ]
    # cilantro alrededor
    B.FILL_Z = 0.0
    hoja = B.mat("cilantro", "#3E7A2A", rough=0.5)
    for k in range(40):
        a = rng.uniform(0, math.tau)
        r = rng.uniform(1.4, 2.4)
        s = rng.uniform(0.05, 0.09)
        B.pieza("esfera", hoja, (r * math.cos(a), r * math.sin(a), 0.01), (s, s * 0.8, 0.008), (0, 0, rng.uniform(0, 6)), u=8, v=4)
    for k, (x, y) in enumerate([(-1.8, 1.2), (-1.6, -1.5), (1.9, -1.4)]):
        B.pieza("esfera", B.mat("tomate", "#D7262E", rough=0.2), (x, y, 0.12), (0.14, 0.14, 0.12), u=16, v=10)
    return cuchara


def animar_cuchara(cuchara, cuadros=96):
    """La cuchara da una vuelta completa por cuadro final: el bucle cierra sin salto."""
    eje = bpy.data.objects.new("giro", None)
    bpy.context.collection.objects.link(eje)
    for o in cuchara:
        o.parent = eje
    sc = bpy.context.scene
    sc.frame_start, sc.frame_end = 1, cuadros
    sc.render.fps = 24
    eje.rotation_euler = (0, 0, 0)
    eje.keyframe_insert("rotation_euler", index=2, frame=1)
    eje.rotation_euler = (0, 0, -math.tau)
    eje.keyframe_insert("rotation_euler", index=2, frame=cuadros + 1)
    for fc in eje.animation_data.action.fcurves if hasattr(eje.animation_data.action, "fcurves") else []:
        for k in fc.keyframe_points:
            k.interpolation = "LINEAR"
    # Blender 5: las curvas viven en capas/canales del action; se fuerza interpolación lineal global.
    try:
        for layer in eje.animation_data.action.layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    for fc in bag.fcurves:
                        for k in fc.keyframe_points:
                            k.interpolation = "LINEAR"
    except AttributeError:
        pass


B.limpiar()
B._mats.clear()
B._mallas.clear()
B.MUESTRAS, B.RES = MUESTRAS, RES
B.preparar("cenital" if QUE.startswith("olla") else "tres-cuartos")
cam = bpy.context.scene.camera
if QUE == "lonchera":
    lonchera()
    cam.data.lens = 95
    d, el, az = 9.5, math.radians(22), math.radians(-28)
    cam.location = (d * math.cos(el) * math.sin(az) + 0.5, -d * math.cos(el) * math.cos(az), d * math.sin(el) + 0.6)
    cam.rotation_euler = (Vector((0.62, -0.45, 0.72)) - cam.location).to_track_quat("-Z", "Y").to_euler()
else:
    cuchara = olla()
    cam.data.lens = 50
    cam.location = (0, 0, 7.2)
if QUE == "olla-video":
    animar_cuchara(cuchara)
    bpy.context.scene.render.filepath = f"{OUT}/olla-####"
    bpy.ops.render.render(animation=True)
    raise SystemExit(0)
bpy.context.scene.render.filepath = f"{OUT}/{QUE}.png"
bpy.ops.render.render(write_still=True)
print("RENDER", bpy.context.scene.render.filepath)
