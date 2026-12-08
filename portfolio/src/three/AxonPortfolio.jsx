import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { profile, projects, skillCategories, experience, education, achievements, certifications } from '../data/portfolio';

const sections = [
  { id: 'home', label: 'HOME', index: '00', color: '#b8f26b' },
  { id: 'about', label: 'ABOUT', index: '01', color: '#75d8ff' },
  { id: 'work', label: 'WORK', index: '02', color: '#ffb865' },
  { id: 'toolkit', label: 'TOOLKIT', index: '03', color: '#b29cff' },
  { id: 'journey', label: 'JOURNEY', index: '04', color: '#f58bc2' },
  { id: 'contact', label: 'CONTACT', index: '05', color: '#b8f26b' },
];

function writeLines(ctx, value, x, y, width, lineHeight, maxLines = 3) {
  const words = String(value || '').split(/\s+/);
  let line = '';
  let count = 0;
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > width && line) {
      ctx.fillText(line, x, y);
      y += lineHeight;
      count += 1;
      if (count >= maxLines) return y;
      line = word;
    } else line = next;
  }
  if (line && count < maxLines) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }
  return y;
}

function buildPanelTexture(section, projectIndex) {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1000;
  const ctx = canvas.getContext('2d');
  const accent = sections.find((item) => item.id === section)?.color || '#b8f26b';
  const bg = ctx.createLinearGradient(0, 0, 1600, 1000);
  bg.addColorStop(0, '#11171a');
  bg.addColorStop(0.57, '#0b0f12');
  bg.addColorStop(1, '#101416');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1600, 1000);

  const glow = ctx.createRadialGradient(1270, 210, 8, 1270, 210, 570);
  glow.addColorStop(0, `${accent}2b`);
  glow.addColorStop(1, `${accent}00`);
  ctx.fillStyle = glow;
  ctx.fillRect(650, 0, 950, 780);
  ctx.strokeStyle = 'rgba(220,239,231,.1)';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 1548, 948);

  ctx.fillStyle = accent;
  ctx.font = '600 23px Arial, sans-serif';
  ctx.letterSpacing = '5px';
  ctx.fillText('AXON ONE   /   PRIYANSHU JOSHI', 88, 90);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(235,244,239,.65)';
  ctx.font = '500 21px Arial, sans-serif';
  ctx.fillText('PERSONAL SYSTEM  •  2026', 1510, 90);
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(220,239,231,.12)';
  ctx.fillRect(88, 124, 1424, 2);
  ctx.fillStyle = accent;
  ctx.font = '600 20px Arial, sans-serif';
  ctx.fillText(`${sections.find((item) => item.id === section)?.index || '00'}   /   ${section.toUpperCase()}`, 88, 182);

  const title = (text, y = 286, size = 76) => {
    ctx.fillStyle = '#f4f7f4';
    ctx.font = `600 ${size}px Arial, sans-serif`;
    ctx.letterSpacing = '-2px';
    return writeLines(ctx, text, 88, y, 1418, size * 1.08, 2);
  };
  const copy = (text, x, y, width, size = 28, lines = 3, color = 'rgba(224,234,228,.78)') => {
    ctx.fillStyle = color;
    ctx.font = `400 ${size}px Arial, sans-serif`;
    ctx.letterSpacing = '0px';
    return writeLines(ctx, text, x, y, width, size * 1.45, lines);
  };
  const label = (text, x, y) => {
    ctx.fillStyle = accent;
    ctx.font = '600 18px Arial, sans-serif';
    ctx.letterSpacing = '3px';
    ctx.fillText(text.toUpperCase(), x, y);
    ctx.letterSpacing = '0px';
  };

  if (section === 'home') {
    label('FULL-STACK ENGINEER  /  APPLIED AI', 90, 225);
    title('Ideas into working systems.', 355, 94);
    ctx.fillStyle = '#b8f26b';
    ctx.fillRect(92, 425, 105, 7);
    copy(profile.intro, 92, 510, 1020, 33, 2);
    const stats = [['05', 'PRODUCT BUILDS'], ['20+', 'REST ENDPOINTS'], ['2027', 'B.TECH / CSE']];
    stats.forEach(([value, caption], i) => {
      const x = 94 + i * 420;
      ctx.fillStyle = '#f4f7f4';
      ctx.font = '600 57px Arial, sans-serif';
      ctx.fillText(value, x, 765);
      label(caption, x, 815);
    });
    copy(profile.location, 92, 912, 1000, 21, 1, 'rgba(224,234,228,.55)');
  } else if (section === 'about') {
    label('PROFILE  /  WHAT I DO', 90, 225);
    title('Build systems that make ideas useful.', 354, 77);
    copy(profile.summary, 92, 475, 1280, 31, 4);
    label('CURRENT FOCUS', 92, 718);
    copy(profile.focus, 92, 770, 630, 27, 2);
    label('BASED IN', 850, 718);
    copy(profile.location, 850, 770, 600, 27, 2);
  } else if (section === 'work') {
    const project = projects[projectIndex] || projects[0];
    label(`${project.kind}  /  SELECTED BUILD`, 90, 225);
    title(project.title, 335, project.title.length > 38 ? 65 : 78);
    copy(project.description, 92, 445, 1320, 26, 3);
    label('SYSTEM NOTES', 92, 648);
    project.features.slice(0, 3).forEach((feature, i) => {
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(102, 700 + i * 62, 5, 0, Math.PI * 2);
      ctx.fill();
      copy(feature, 124, 708 + i * 62, 1260, 21, 1, 'rgba(224,234,228,.78)');
    });
    label('STACK', 92, 920);
    copy(project.stack.slice(0, 6).join('   /   '), 200, 920, 1250, 20, 1, 'rgba(224,234,228,.7)');
  } else if (section === 'toolkit') {
    label('TOOLS  /  METHODS  /  FUNDAMENTALS', 90, 225);
    title('The working stack.', 338, 82);
    const entries = Object.entries(skillCategories);
    entries.forEach(([group, items], i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 96 + col * 710;
      const y = 478 + row * 112;
      label(group, x, y);
      copy(items.join('   /   '), x, y + 40, 650, 19, 2, 'rgba(224,234,228,.73)');
    });
  } else if (section === 'journey') {
    label('EXPERIENCE  /  EDUCATION  /  RECOGNITION', 90, 225);
    title('Learning by shipping.', 338, 82);
    const exp = experience[0];
    label(exp.role, 94, 470);
    copy(`${exp.company}  ·  ${exp.duration}`, 94, 512, 610, 23, 1, '#f4f7f4');
    copy(exp.points[0], 94, 558, 610, 20, 3);
    label('EDUCATION', 820, 470);
    copy(education[0].degree, 820, 512, 600, 23, 2, '#f4f7f4');
    copy(`${education[0].institution}  ·  ${education[0].details}`, 820, 572, 600, 20, 2);
    label('SELECTED RECOGNITION', 94, 760);
    achievements.slice(0, 3).forEach((item, i) => {
      const x = 94 + i * 470;
      copy(item.title, x, 810, 410, 21, 2, '#f4f7f4');
      copy(item.detail, x, 872, 410, 16, 2, 'rgba(224,234,228,.63)');
    });
    ctx.fillStyle = 'rgba(224,234,228,.52)';
    ctx.font = '400 16px Arial, sans-serif';
    ctx.fillText(`+ ${certifications.length} certifications`, 1220, 947);
  } else {
    label('OPEN TO THOUGHTFUL TEAMS & GOOD PROBLEMS', 90, 225);
    title('Let’s build something useful.', 348, 78);
    copy('Full-stack products, practical AI, and ideas worth making real.', 92, 470, 1200, 31, 2);
    label('EMAIL', 94, 650);
    copy(profile.email, 94, 704, 700, 31, 1, '#f4f7f4');
    label('LOCATION', 850, 650);
    copy(profile.location, 850, 704, 570, 26, 1, '#f4f7f4');
    label('PHONE', 94, 815);
    copy(profile.phone, 94, 866, 700, 25, 1, 'rgba(224,234,228,.76)');
    copy('Use the contact control below to send a message.', 850, 866, 570, 22, 2, 'rgba(224,234,228,.65)');
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function labelTexture(section) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  const accent = sections.find((item) => item.id === section.id)?.color || '#b8f26b';
  ctx.fillStyle = 'rgba(11,15,18,.96)';
  ctx.fillRect(2, 2, 508, 156);
  ctx.strokeStyle = `${accent}cc`;
  ctx.lineWidth = 4;
  ctx.strokeRect(3, 3, 506, 154);
  ctx.fillStyle = accent;
  ctx.font = '600 23px Arial, sans-serif';
  ctx.fillText(section.index, 28, 96);
  ctx.fillStyle = '#f4f7f4';
  ctx.font = '600 36px Arial, sans-serif';
  ctx.letterSpacing = '3px';
  ctx.fillText(section.label, 110, 99);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function Panel({ section, projectIndex, width, height }) {
  const surface = useMemo(() => buildPanelTexture(section, projectIndex), [section, projectIndex]);
  const frameGeometry = useMemo(() => new THREE.BoxGeometry(width, height, 0.28), [width, height]);
  return (
    <group>
      <mesh geometry={frameGeometry} position={[0, 0, 0]} castShadow>
        <meshPhysicalMaterial color="#222c30" metalness={0.78} roughness={0.27} clearcoat={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.148]}>
        <planeGeometry args={[width - 0.13, height - 0.13]} />
        <meshBasicMaterial map={surface} toneMapped={false} />
      </mesh>
      <mesh position={[-width / 2 + 0.12, 0, 0.17]}>
        <boxGeometry args={[0.045, height - 0.25, 0.018]} />
        <meshBasicMaterial color="#b8f26b" toneMapped={false} />
      </mesh>
      <mesh position={[width / 2 - 0.08, -height / 2 + 0.1, 0.19]}>
        <boxGeometry args={[0.35, 0.025, 0.025]} />
        <meshBasicMaterial color="#75d8ff" toneMapped={false} />
      </mesh>
    </group>
  );
}

function Satellite({ section, active, position, onSelect, reducedMotion }) {
  const group = useRef();
  const texture = useMemo(() => labelTexture(section), [section]);
  useFrame(({ clock }) => {
    if (group.current && !reducedMotion) {
      group.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.7 + Number(section.index)) * 0.08;
      group.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.34 + Number(section.index)) * 0.035;
    }
  });
  return (
    <group ref={group} position={position} onClick={(event) => { event.stopPropagation(); onSelect(section.id); }}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = 'default'; }}>
      <mesh>
        <boxGeometry args={[active ? 1.38 : 1.18, active ? 0.44 : 0.38, 0.08]} />
        <meshPhysicalMaterial color={active ? '#b8f26b' : '#303b3e'} metalness={0.74} roughness={0.24} emissive={active ? '#4e782a' : '#101719'} emissiveIntensity={active ? 0.48 : 0.15} />
      </mesh>
      <mesh position={[0, 0, 0.052]}>
        <planeGeometry args={[active ? 1.34 : 1.14, active ? 0.42 : 0.36]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function ParticleField({ reducedMotion }) {
  const pointsRef = useRef();
  const positions = useMemo(() => {
    const data = new Float32Array(720 * 3);
    for (let i = 0; i < data.length; i += 3) {
      data[i] = (Math.random() - 0.5) * 24;
      data[i + 1] = (Math.random() - 0.5) * 15;
      data[i + 2] = -6 - Math.random() * 8;
    }
    return data;
  }, []);
  useFrame(({ clock }) => {
    if (pointsRef.current && !reducedMotion) pointsRef.current.rotation.y = clock.getElapsedTime() * 0.008;
  });
  return (
    <points ref={pointsRef}>
      <bufferGeometry><bufferAttribute attach="attributes-position" array={positions} count={positions.length / 3} itemSize={3} /></bufferGeometry>
      <pointsMaterial color="#b8d5c6" size={0.025} sizeAttenuation transparent opacity={0.62} />
    </points>
  );
}

function World({ section, projectIndex, onSelect, reducedMotion }) {
  const world = useRef();
  const { viewport, size } = useThree();
  const narrow = size.width < 720;
  const width = Math.min(8.65, viewport.width * (narrow ? 0.84 : 0.72));
  const height = width * 0.625;
  const orbitX = width / 2 + (narrow ? 0.08 : 0.84);
  const orbitY = height / 2 + (narrow ? 0.35 : 0.25);
  const positions = narrow
    ? [[-orbitX * 0.72, orbitY * 0.7, -0.1], [orbitX * 0.72, orbitY * 0.7, -0.1], [-orbitX, 0, -0.1], [orbitX, 0, -0.1], [-orbitX * 0.72, -orbitY * 0.72, -0.1], [orbitX * 0.72, -orbitY * 0.72, -0.1]]
    : [[-orbitX, orbitY, -0.2], [0, orbitY + 0.55, -0.6], [orbitX, orbitY, -0.2], [orbitX, -orbitY, -0.2], [0, -orbitY - 0.55, -0.6], [-orbitX, -orbitY, -0.2]];

  useFrame(({ clock, pointer }) => {
    if (!world.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    world.current.rotation.y = THREE.MathUtils.lerp(world.current.rotation.y, pointer.x * 0.045 + Math.sin(t * 0.1) * 0.012, 0.035);
    world.current.rotation.x = THREE.MathUtils.lerp(world.current.rotation.x, -pointer.y * 0.03, 0.035);
  });

  return (
    <group ref={world}>
      <ParticleField reducedMotion={reducedMotion} />
      <mesh position={[0, 0, -2.2]} rotation={[0.15, 0.1, 0.06]}>
        <torusGeometry args={[Math.max(width * 0.56, 3.2), 0.012, 8, 180]} />
        <meshBasicMaterial color="#b8f26b" transparent opacity={0.38} />
      </mesh>
      <mesh position={[0, 0, -2.6]} rotation={[1.25, 0.34, -0.2]}>
        <torusGeometry args={[Math.max(width * 0.47, 2.8), 0.008, 8, 160]} />
        <meshBasicMaterial color="#75d8ff" transparent opacity={0.3} />
      </mesh>
      <group position={[width * 0.32, height * 0.48, -0.8]}>
        <mesh>
          <icosahedronGeometry args={[0.54, 2]} />
          <meshPhysicalMaterial color="#b8f26b" metalness={0.62} roughness={0.18} emissive="#456a25" emissiveIntensity={0.8} />
        </mesh>
        <mesh rotation={[0.6, 0.5, 0.1]}>
          <torusGeometry args={[0.83, 0.018, 12, 90]} />
          <meshBasicMaterial color="#b8f26b" transparent opacity={0.75} />
        </mesh>
      </group>
      {sections.map((item, index) => (
        <Satellite key={item.id} section={item} active={section === item.id} position={positions[index]} onSelect={onSelect} reducedMotion={reducedMotion} />
      ))}
      <Panel section={section} projectIndex={projectIndex} width={width} height={height} />
    </group>
  );
}

export default function AxonPortfolio({ section, projectIndex, onSelect, reducedMotion }) {
  return (
    <Canvas
      className="axon-canvas"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 11], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      fallback={<div className="webgl-fallback">This portfolio uses WebGL. Enable WebGL in your browser to explore the 3D view.</div>}
      onCreated={({ gl }) => { gl.outputColorSpace = THREE.SRGBColorSpace; gl.toneMapping = THREE.ACESFilmicToneMapping; }}
    >
      <color attach="background" args={['#080b0d']} />
      <ambientLight intensity={1.4} />
      <directionalLight position={[4, 6, 7]} intensity={3.2} color="#e9f5ec" />
      <pointLight position={[-5, 2, 3]} intensity={42} color="#9edb7c" distance={17} />
      <pointLight position={[5, -3, -1]} intensity={35} color="#65bbdc" distance={15} />
      <World section={section} projectIndex={projectIndex} onSelect={onSelect} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
