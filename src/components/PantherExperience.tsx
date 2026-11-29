"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import { ArrowDown, ArrowUpRight, X, Menu } from "lucide-react";

type Detail = { id: string; eyebrow: string; title: string; copy: string; note: string };

const details: Detail[] = [
  { id: "panther", eyebrow: "01 / The living sculpture", title: "A study in silence.", copy: "A symbol of quiet power, the black panther moves through a world softened by mist. Every curve, shadow and glint is considered.", note: "THE PANTHERA STUDY · FORM & INSTINCT" },
  { id: "eyes", eyebrow: "02 / A closer encounter", title: "The gaze of the wild.", copy: "An intimate portrait of luminous eyes and a coat that catches the light like polished onyx. Darkness, rendered with precision.", note: "ONYX BLACK · AMBER LIGHT" },
  { id: "jewels", eyebrow: "03 / Objects of desire", title: "Sculpted to endure.", copy: "Organic silhouettes meet precious metal. A quiet conversation between the natural world and the art of adornment.", note: "SCULPTURAL OBJECTS · FORM & FINISH" }
];

function Leaf({ position, rotation, scale = 1, color = "#d9dddc" }: { position: [number, number, number]; rotation: [number, number, number]; scale?: number; color?: string }) {
  return <mesh position={position} rotation={rotation} scale={[.19 * scale, .78 * scale, .055 * scale]} castShadow>
    <sphereGeometry args={[1, 16, 20]} />
    <meshStandardMaterial color={color} roughness={.72} metalness={.04} side={THREE.DoubleSide} />
  </mesh>;
}

function Botanical({ position, flip = 1 }: { position: [number, number, number]; flip?: number }) {
  const leaves = Array.from({ length: 7 }, (_, i) => i);
  return <group position={position} rotation={[0, 0, flip * -.12]}>
    <mesh position={[0, .75, 0]}><cylinderGeometry args={[.018, .035, 1.5, 8]} /><meshStandardMaterial color="#bfc6c4" roughness={.8} /></mesh>
    {leaves.map((i) => <Leaf key={i} position={[Math.sin(i * .92) * (.25 + i * .055), .35 + i * .2, Math.cos(i * .92) * .12]} rotation={[.1, 0, flip * (-.95 + i * .29)]} scale={.75 + (i % 3) * .12} color={i % 2 ? "#e2e5e3" : "#cbd1cf"} />)}
  </group>;
}

function Orchid({ position }: { position: [number, number, number] }) {
  return <group position={position}>
    <mesh position={[0, .5, 0]}><cylinderGeometry args={[.012, .02, 1, 7]} /><meshStandardMaterial color="#c5ccca" /></mesh>
    {[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[Math.cos(i * 1.256) * .14, .98 + Math.sin(i * 1.256) * .12, 0]} rotation={[0, 0, Math.cos(i * 1.256) * .45]} scale={[.16, .25, .07]}><sphereGeometry args={[1, 14, 14]} /><meshStandardMaterial color="#f5f4f0" roughness={.48} /></mesh>)}
    <mesh position={[0, .99, .07]} scale={[.07, .08, .06]}><sphereGeometry args={[1, 16, 16]} /><meshStandardMaterial color="#c4b8a6" /></mesh>
  </group>;
}

function Panther() {
  const body = useRef<THREE.Group>(null);
  const legs = useRef<THREE.Group[]>([]);
  const tail = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-.82, .13, 0), new THREE.Vector3(-1.25, .25, .03), new THREE.Vector3(-1.55, .68, .05), new THREE.Vector3(-1.85, .85, .05)
  ]), []);
  useFrame((state) => {
    if (body.current) {
      body.current.position.y = -.05 + Math.sin(state.clock.elapsedTime * 1.6) * .035;
      body.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.6) * .018;
    }
    legs.current.forEach((leg, i) => { if (leg) leg.rotation.z = Math.sin(state.clock.elapsedTime * 2.1 + (i % 2) * Math.PI) * .16; });
  });
  return <group ref={body} position={[0, .05, 0]} rotation={[0, -.12, 0]}>
    <mesh position={[0, .12, 0]} scale={[1.18, .43, .39]} castShadow><sphereGeometry args={[1, 40, 32]} /><meshPhysicalMaterial color="#080a0b" roughness={.23} metalness={.22} clearcoat={.9} clearcoatRoughness={.18} /></mesh>
    <mesh position={[.91, .27, 0]} scale={[.4, .34, .31]} castShadow><sphereGeometry args={[1, 32, 28]} /><meshPhysicalMaterial color="#080a0b" roughness={.2} metalness={.2} clearcoat={1} /></mesh>
    <mesh position={[1.18, .13, .015]} scale={[.2, .14, .22]}><sphereGeometry args={[1, 24, 20]} /><meshStandardMaterial color="#111516" roughness={.35} /></mesh>
    {[-.24, .24].map((z) => <group key={z} position={[1.02, .39, z]} rotation={[0, 0, -.12]}><mesh position={[0, .19, 0]} rotation={[0, 0, -.18]}><coneGeometry args={[.12, .29, 3]} /><meshPhysicalMaterial color="#090b0c" roughness={.24} /></mesh></group>)}
    {[-1, 1].map((side) => <group key={side} position={[1.16, .31, side * .255]}><mesh scale={[.065, .038, .025]}><sphereGeometry args={[1, 18, 14]} /><meshStandardMaterial color="#d7b77b" emissive="#b58a49" emissiveIntensity={.5} /></mesh><mesh position={[.012, 0, side * .018]} scale={[.014, .032, .012]}><sphereGeometry args={[1, 12, 12]} /><meshBasicMaterial color="#080909" /></mesh></group>)}
    <mesh position={[1.34, .08, 0]} scale={[.12, .075, .12]}><sphereGeometry args={[1, 18, 16]} /><meshStandardMaterial color="#17191a" /></mesh>
    <mesh position={[-.18, .48, 0]} scale={[.35, .12, .27]}><sphereGeometry args={[1, 24, 18]} /><meshPhysicalMaterial color="#0c0e0f" roughness={.28} clearcoat={.8} /></mesh>
    <mesh><tubeGeometry args={[tail, 40, .075, 10, false]} /><meshPhysicalMaterial color="#080a0b" roughness={.22} clearcoat={.9} /></mesh>
    {[-.62, .65].map((x, i) => [-.24, .24].map((z, j) => <group key={x + "-" + z} ref={(el) => { if (el) legs.current[i * 2 + j] = el; }} position={[x, -.16, z]}><mesh position={[0, -.28, 0]} scale={[.14, .43, .13]} castShadow><capsuleGeometry args={[.13, .42, 5, 10]} /><meshPhysicalMaterial color="#080a0b" roughness={.25} clearcoat={.8} /></mesh><mesh position={[.1, -.52, .015]} scale={[.22, .1, .14]}><sphereGeometry args={[1, 18, 14]} /><meshStandardMaterial color="#0b0d0e" /></mesh></group>))}
  </group>;
}

function JungleScene() {
  return <Canvas shadows dpr={[1, 1.6]} camera={{ position: [0, 2.35, 7.4], fov: 39 }}>
    <color attach="background" args={["#eeefed"]} />
    <fog attach="fog" args={["#eeefed", 7, 17]} />
    <ambientLight intensity={1.2} />
    <directionalLight position={[-3, 7, 4]} intensity={2.5} castShadow shadow-mapSize={[1024, 1024]} />
    <spotLight position={[2, 6, -2]} intensity={3} angle={.5} penumbra={1} color="#ffffff" />
    <pointLight position={[-3, 1, 1]} intensity={1.2} color="#d5d9d8" />
    <Environment preset="studio" />
    <group position={[0, -.25, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.55, 0]} receiveShadow><planeGeometry args={[30, 30]} /><meshStandardMaterial color="#e6e8e6" roughness={.95} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.535, 1.1]}><planeGeometry args={[2.1, 14]} /><meshStandardMaterial color="#f7f7f4" roughness={.9} /></mesh>
      <Panther />
      <Botanical position={[-2.55, -.45, -.1]} flip={1} />
      <Botanical position={[-3.15, -.45, -1.4]} flip={-1} />
      <Botanical position={[2.7, -.45, -.6]} flip={-1} />
      <Botanical position={[3.3, -.45, -1.5]} flip={1} />
      <Botanical position={[-1.8, -.45, -2.5]} flip={1} />
      <Botanical position={[2, -.45, -2.8]} flip={-1} />
      <Orchid position={[-2.15, -.4, .2]} />
      <Orchid position={[2.3, -.4, -.1]} />
    </group>
  </Canvas>;
}

function DetailArtwork({ id }: { id: string }) {
  if (id === "jewels") return <div className="detail-art detail-art--jewel"><div className="jewel-ring" /><span>FORM STUDY Nº 03</span></div>;
  if (id === "eyes") return <div className="detail-art detail-art--eyes"><div className="panther-eye panther-eye--left" /><div className="panther-eye panther-eye--right" /><span>THE GAZE / ONYX</span></div>;
  return <div className="detail-art detail-art--coat"><div className="coat-highlight" /><span>BLACK PANTHERA / STUDY 01</span></div>;
}

export default function PantherExperience() {
  const [active, setActive] = useState<Detail | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const openDetail = (id: string) => setActive(details.find((item) => item.id === id) ?? details[0]);
  return <main className="panther-site">
    <section className="panther-hero" id="top">
      <div className="panther-scene"><Suspense fallback={null}><JungleScene /></Suspense></div>
      <div className="scene-haze" />
      <header className="panther-nav">
        <button className="nav-link nav-menu" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}><Menu size={15} strokeWidth={1.3} /> <span>Menu</span></button>
        <a href="#top" className="brand-lockup">ARSHU <span>ATELIER</span></a>
        <a href="#about" className="nav-link nav-about">About <ArrowUpRight size={13} /></a>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.div className="menu-panel" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}><button onClick={() => { setMenuOpen(false); document.getElementById("story")?.scrollIntoView({ behavior: "smooth" }); }}>The story</button><button onClick={() => { setMenuOpen(false); document.getElementById("objects")?.scrollIntoView({ behavior: "smooth" }); }}>Objects & details</button><button onClick={() => { setMenuOpen(false); document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }); }}>About the study</button></motion.div>}
      </AnimatePresence>
      <div className="hero-kicker"><span>AN IMMERSIVE STUDY</span><span>NO. 001 — THE WILD</span></div>
      <div className="hero-copy">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="hero-overline">A world beyond the ordinary</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .1 }}>INTO THE<br /><i>WILD.</i></motion.h1>
        <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>Where instinct meets elegance.<br />A quiet portrait of nature, form and mystery.</motion.p>
        <button className="discover-link" onClick={() => openDetail("panther")}>DISCOVER THE PANTHER <ArrowUpRight size={14} /></button>
      </div>
      <button className="floating-frame frame-left" onClick={() => openDetail("eyes")} aria-label="Explore the panther's gaze"><div className="frame-image frame-eyes"><span className="eye-glint" /></div><span className="frame-caption"><b>01</b> THE GAZE <ArrowUpRight size={12} /></span></button>
      <button className="floating-frame frame-right" onClick={() => openDetail("jewels")} aria-label="Explore sculptural jewellery"><div className="frame-image frame-jewel"><div className="mini-ring" /></div><span className="frame-caption"><b>02</b> OBJECTS OF DESIRE <ArrowUpRight size={12} /></span></button>
      <div className="hero-foot"><span>AN EXERCISE IN QUIET POWER</span><a href="#story">SCROLL TO EXPLORE <ArrowDown size={12} /></a><span>ARSHU DESIGNER · 2026</span></div>
      <div className="vertical-note">PANTHERA · THE SILENT SOVEREIGN</div>
    </section>
    <section className="story-section" id="story"><div className="story-index">01 / THE ENCOUNTER</div><div className="story-layout"><p className="story-aside">A portrait<br />in <i>contrast.</i></p><div><h2>The beauty of<br /><i>untamed elegance.</i></h2><p className="story-copy">A meeting of shadow and softness. The black panther moves through an alabaster world, framed by sculptural foliage and the delicate architecture of orchids. A study in restraint, presence and quiet power.</p><button className="text-action" onClick={() => openDetail("panther")}>ENTER THE STUDY <ArrowUpRight size={14} /></button></div></div></section>
    <section className="objects-section" id="objects"><div className="objects-heading"><div><p className="section-eyebrow">02 / DETAILS IN FOCUS</p><h2>Look a little<br /><i>closer.</i></h2></div><p>Three fragments from a world shaped by instinct, light and the art of detail.</p></div><div className="object-grid">
      <button className="object-card object-card--coat" onClick={() => openDetail("panther")}><div className="object-visual object-coat"><span className="object-orbit" /></div><span className="object-meta">01 / MATERIAL</span><strong>The onyx coat</strong><span className="object-open">EXPLORE <ArrowUpRight size={13} /></span></button>
      <button className="object-card object-card--eyes" onClick={() => openDetail("eyes")}><div className="object-visual object-eyes"><span className="object-eye" /></div><span className="object-meta">02 / INSTINCT</span><strong>A luminous gaze</strong><span className="object-open">EXPLORE <ArrowUpRight size={13} /></span></button>
      <button className="object-card object-card--jewel" onClick={() => openDetail("jewels")}><div className="object-visual object-jewel"><span className="object-jewel-ring" /></div><span className="object-meta">03 / ADORNMENT</span><strong>Organic sculpture</strong><span className="object-open">EXPLORE <ArrowUpRight size={13} /></span></button>
    </div></section>
    <footer className="panther-footer" id="about"><p className="section-eyebrow">ARSHU DESIGNER / AN EXPERIMENT IN FORM</p><h2>Beauty lives<br />in the <i>details.</i></h2><div><span>© 2026 ARSHU DESIGNER</span><a href="#top">BACK TO THE WILD ↑</a></div></footer>
    <AnimatePresence>
      {active && <motion.div className="detail-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}><motion.div className="detail-dialog" role="dialog" aria-modal="true" aria-label={active.title} initial={{ y: 28, scale: .98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 18, scale: .98 }} transition={{ duration: .4, ease: [.22, 1, .36, 1] }} onClick={(e) => e.stopPropagation()}><button className="detail-close" onClick={() => setActive(null)} aria-label="Close detail"><X size={19} /></button><DetailArtwork id={active.id} /><div className="detail-text"><p className="section-eyebrow">{active.eyebrow}</p><h2>{active.title}</h2><p>{active.copy}</p><span>{active.note}</span></div></motion.div></motion.div>}
    </AnimatePresence>
  </main>;
}
