# Renders the Shoppers "Tap it" card scene from the TapCeipt 3D model.
#
#   Blender -b TapCeipt_master.blend -P scripts/blender/tap-card-scene.py -- \
#     out=final w=1800 h=900 samples=128 rot=-26 cx=-0.17 cy=-0.44 cz=0.15 \
#     tx=-0.045 tz=0.10 lens=36 dx=-0.075 dy=0.045 gap=0.03 facecam=0.55 \
#     tilt=0 spin=-22 screen=3.6 gloss=0.02
#
# Expects phone-screen.png (the receipt-front screen, cropped from
# public/v2/front-barcode.webp at 28,19 560x1217) next to the .blend.
# Renders the device and a phone over a transparent shadow catcher; the
# result is composited onto the generated café counter plate (blurred 9px and
# darkened to 70% so the device and the phone lead) and saved as
# public/v2/tap-card-3d.webp. Values above are the ones used for that image.
import bpy, math, sys
from mathutils import Vector, Matrix
args = dict(a.split("=") for a in sys.argv[sys.argv.index("--")+1:])
W = bpy.path.abspath("//")
s = bpy.context.scene
s.render.resolution_x, s.render.resolution_y = int(args.get("w", 768)), int(args.get("h", 512))
s.cycles.samples = int(args.get("samples", 16)); s.cycles.use_denoising = True
s.render.film_transparent = True
for c in [o for o in bpy.data.objects if o.type == "CAMERA"]: pass

root = bpy.data.objects["TapCeipt_Root"]
root.animation_data_clear()
root.rotation_euler[2] = math.radians(float(args.get("rot", -28)))
bpy.context.view_layer.update()

# Face centre and normal from the printed face
fp = bpy.data.objects["Face_Print"]
mw = fp.matrix_world
verts = [mw @ v.co for v in fp.data.vertices]
centre = sum(verts, Vector()) / len(verts)
normal = (mw.to_3x3() @ fp.data.polygons[0].normal).normalized()
if normal.z < 0: normal = -normal
# face local axes
xaxis = (mw.to_3x3() @ Vector((1, 0, 0))).normalized()
yaxis = normal.cross(xaxis).normalized()
print("FACE", tuple(round(c, 3) for c in centre), "N", tuple(round(c, 3) for c in normal))

# Phone: a rounded slab with the receipt screen, held over the tap area
pw, ph, pt = 0.0715, 0.147, 0.0082
bpy.ops.mesh.primitive_cube_add(size=1)
phone = bpy.context.active_object; phone.name = "Phone"
phone.scale = (pw, ph, pt)
bev = phone.modifiers.new("bevel", "BEVEL"); bev.width = 0.009; bev.segments = 12
bpy.ops.object.transform_apply(scale=True)
body = bpy.data.materials.new("PhoneBody"); body.use_nodes = True
b = body.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (0.03, 0.03, 0.035, 1); b.inputs["Metallic"].default_value = 0.8; b.inputs["Roughness"].default_value = 0.25
phone.data.materials.append(body)
bpy.ops.mesh.primitive_plane_add(size=1)
scr = bpy.context.active_object; scr.name = "Screen"
scr.scale = (pw * 0.94, ph * 0.965, 1); bpy.ops.object.transform_apply(scale=True)
scr.location = (0, 0, pt / 2 + 0.0002)
sm = bpy.data.materials.new("Screen"); sm.use_nodes = True
nt = sm.node_tree; nt.nodes.clear()
tex = nt.nodes.new("ShaderNodeTexImage"); tex.image = bpy.data.images.load(W + "phone-screen.png")
em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Strength"].default_value = float(args.get("screen", 1.4))
gl = nt.nodes.new("ShaderNodeBsdfGlossy"); gl.inputs["Roughness"].default_value = 0.05
mix = nt.nodes.new("ShaderNodeMixShader"); mix.inputs[0].default_value = float(args.get("gloss", 0.03))
out = nt.nodes.new("ShaderNodeOutputMaterial")
nt.links.new(tex.outputs["Color"], em.inputs["Color"]); nt.links.new(em.outputs[0], mix.inputs[1]); nt.links.new(gl.outputs[0], mix.inputs[2]); nt.links.new(mix.outputs[0], out.inputs[0])
scr.data.materials.append(sm)
scr.parent = phone
# orient phone parallel to the face, screen outward, then tilt it a little toward camera
pos = centre + normal * float(args.get("gap", 0.035)) + xaxis * float(args.get("dx", -0.02)) + yaxis * float(args.get("dy", -0.01))
camloc = Vector((float(args.get("cx", -0.12)), float(args.get("cy", -0.62)), float(args.get("cz", 0.16))))
k_face = float(args.get("facecam", 0))
pn = (normal * (1 - k_face) + (camloc - pos).normalized() * k_face).normalized()
up = Vector((0, 0, 1))
px = up.cross(pn).normalized(); py = pn.cross(px).normalized()
basis = Matrix((px, py, pn)).transposed()
phone.matrix_world = Matrix.Translation(pos) @ basis.to_4x4() @ Matrix.Rotation(math.radians(float(args.get("tilt", 12))), 4, "Y") @ Matrix.Rotation(math.radians(float(args.get("spin", 8))), 4, "Z")

# Camera low over the counter
cam_data = bpy.data.cameras.new("PlateCam"); cam = bpy.data.objects.new("PlateCam", cam_data); s.collection.objects.link(cam)
cam_data.lens = float(args.get("lens", 45)); cam_data.shift_x = float(args.get("shiftx", -0.12)); cam_data.shift_y = float(args.get("shifty", 0.0))
cam.location = Vector((float(args.get("cx", -0.12)), float(args.get("cy", -0.62)), float(args.get("cz", 0.16))))
target = Vector((float(args.get("tx", 0)), 0, float(args.get("tz", 0.085))))
cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
s.camera = cam
# warm the key light to match the café
k = bpy.data.objects["Key"].data; k.color = (1.0, 0.84, 0.68)
s.view_settings.exposure = float(args.get("exp", -1.9))
for n in ("Fill", "Rim"):
    l = bpy.data.objects[n].data; l.color = (1.0, 0.9, 0.8) if n == "Fill" else (0.75, 0.6, 1.0)
s.render.filepath = W + args.get("out", "draft") + ".png"
bpy.ops.render.render(write_still=True)
