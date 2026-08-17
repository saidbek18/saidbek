import React, { useEffect, useMemo, useRef, useState } from "react";
import ProjectModal from "./components/ProjectModal";
import CommandPalette from "./components/CommandPalette";
import Contact from "./components/Contact";
const styles = `
*{box-sizing:border-box}
html{scroll-behavior:smooth;background:#050505}
body{
margin:0;background:#050505;color:#f4f4f1;
font-family:Arial,Helvetica,sans-serif;overflow-x:hidden
}
button,input,textarea,select{font:inherit}
button{cursor:pointer}
::selection{background:#d8ff3e;color:#050505}

.universe{
min-height:100vh;
background:
radial-gradient(circle at 75% 15%,rgba(216,255,62,.035),transparent 25%),
radial-gradient(circle at 20% 65%,rgba(255,255,255,.025),transparent 30%),
#050505
}

.grid{
position:fixed;inset:0;pointer-events:none;opacity:.28;z-index:0;
background-image:
linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),
linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);
background-size:90px 90px
}

.noise{
position:fixed;inset:0;pointer-events:none;opacity:.025;z-index:50;
background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")
}

/* NAV */

.nav{
position:fixed;top:0;left:0;right:0;height:82px;
padding:0 4vw;display:flex;align-items:center;
justify-content:space-between;
border-bottom:1px solid rgba(255,255,255,.08);
background:rgba(5,5,5,.72);backdrop-filter:blur(18px);
z-index:100
}

.logo{
border:0;background:transparent;color:#fff;
display:flex;align-items:center;gap:9px;
font-family:monospace;font-size:11px;
letter-spacing:.18em
}

.logo-mark{color:#d8ff3e;font-size:22px}

.nav-links{display:flex;gap:30px}

.nav-links button{
border:0;background:transparent;color:#666;
font-family:monospace;font-size:9px;
letter-spacing:.15em;transition:.2s
}

.nav-links button:hover{color:#fff}

.available{
display:flex;align-items:center;gap:8px;
color:#777;font-family:monospace;
font-size:9px;letter-spacing:.12em
}

.available-dot{
width:6px;height:6px;border-radius:50%;
background:#d8ff3e;box-shadow:0 0 14px #d8ff3e
}

.menu-btn{
display:none;border:0;background:none;color:white;font-size:22px
}

/* HERO */

.hero{
position:relative;z-index:2;min-height:100vh;
padding:150px 6vw 70px;
display:flex;align-items:center
}

.hero-content{width:100%}

.eyebrow{
display:flex;align-items:center;gap:10px;
color:#666;font:9px monospace;
letter-spacing:.18em;margin-bottom:42px
}

.hero h1{
margin:0;font-size:clamp(60px,11vw,175px);
line-height:.81;letter-spacing:-.075em;
font-weight:600
}

.outline{
color:transparent;
-webkit-text-stroke:1px #555
}

.green{color:#d8ff3e}

.hero-bottom{
margin-top:75px;
display:flex;align-items:flex-end;
justify-content:space-between;gap:40px
}

.description{
color:#666;font:10px/1.8 monospace
}

.explore{
height:55px;padding:0 24px;border:0;
background:#fff;color:#000;
font:9px monospace;letter-spacing:.13em;
transition:.25s
}

.explore:hover{transform:translateY(-4px)}

.meta{display:flex;gap:35px}

.meta-item{display:flex;flex-direction:column;gap:7px}
.meta-label{color:#444;font:8px monospace;letter-spacing:.14em}
.meta-value{color:#aaa;font:9px monospace}
.green-text{color:#d8ff3e}

.coordinate{
position:absolute;color:#444;
font:8px/1.7 monospace;letter-spacing:.12em
}

.coordinate.top{top:110px;right:4vw;text-align:right}
.coordinate.bottom{bottom:28px;left:4vw}

/* SECTIONS */

.section{
position:relative;z-index:2;
min-height:100vh;padding:150px 6vw;
border-top:1px solid rgba(255,255,255,.08);
display:flex;align-items:center
}

.section-label{
color:#555;font:9px monospace;
letter-spacing:.17em;margin-bottom:35px
}

.manifesto p{
max-width:1300px;margin:0;
font-size:clamp(55px,9vw,140px);
line-height:.88;letter-spacing:-.075em
}

.muted{color:#444}

/* WORK */

.work-wrap{width:100%}

.filters{
display:flex;gap:8px;margin-bottom:45px;
flex-wrap:wrap
}

.filter{
border:1px solid #242424;background:#080808;
color:#666;padding:9px 14px;
font:8px monospace;letter-spacing:.12em;
transition:.2s
}

.filter:hover,.filter.active{
background:#d8ff3e;color:#050505;
border-color:#d8ff3e
}

.project{
position:relative;padding:34px 0;
border-top:1px solid rgba(255,255,255,.1);
display:grid;grid-template-columns:70px 1fr 230px;
align-items:center;transition:.3s
}

.project:last-child{border-bottom:1px solid rgba(255,255,255,.1)}

.project:hover{
padding-left:18px;padding-right:18px;
background:rgba(255,255,255,.018)
}

.project-number{color:#444;font:10px monospace}

.project-title{
font-size:clamp(30px,5vw,70px);
letter-spacing:-.055em
}

.project-info{
color:#666;font:9px/1.8 monospace;text-align:right
}

.project-arrow{
color:#d8ff3e;margin-left:15px;
opacity:0;transition:.2s
}

.project:hover .project-arrow{opacity:1}

/* MODAL */

.modal-bg{
position:fixed;inset:0;z-index:1000;
background:rgba(0,0,0,.78);
backdrop-filter:blur(15px);
display:flex;align-items:center;justify-content:center;
padding:30px
}

.modal{
width:min(950px,100%);
max-height:90vh;overflow:auto;
background:#090909;border:1px solid #292929;
box-shadow:0 40px 120px rgba(0,0,0,.8)
}

.modal-top{
height:65px;padding:0 25px;
border-bottom:1px solid #222;
display:flex;justify-content:space-between;
align-items:center
}

.modal-top span{font:9px monospace;color:#666;letter-spacing:.13em}

.close{
border:0;background:none;color:#777;font-size:22px
}

.modal-body{padding:45px}

.modal-body h2{
font-size:clamp(55px,9vw,110px);
line-height:.85;letter-spacing:-.07em;
margin:0 0 30px
}

.modal-description{
color:#888;max-width:650px;
font:12px/1.8 monospace
}

.modal-grid{
display:grid;grid-template-columns:1fr 1fr;
gap:1px;background:#222;margin-top:45px
}

.modal-box{
background:#090909;padding:25px;
min-height:120px
}

.modal-box span{
display:block;color:#444;
font:8px monospace;letter-spacing:.13em;
margin-bottom:12px
}

.modal-box strong{font-size:17px;font-weight:400}

/* ABOUT */

.about-grid{
width:100%;display:grid;
grid-template-columns:1fr 1fr;gap:10vw
}

.about-text{
color:#aaa;font-size:clamp(24px,3vw,48px);
line-height:1.15;letter-spacing:-.04em
}

.obsessed{
border-left:1px solid #333;padding-left:35px
}

.obsessed-title{
color:#555;font:9px monospace;
letter-spacing:.15em;margin-bottom:25px
}

.obsessed div{
color:#888;padding:11px 0;
border-bottom:1px solid #181818;
font:11px monospace
}

/* SKILLS */

.skills{
width:100%;display:grid;
grid-template-columns:repeat(3,1fr);
gap:1px;background:#222
}

.skill-group{
background:#080808;padding:30px;
min-height:260px
}

.skill-group-title{
color:#555;font:9px monospace;
letter-spacing:.14em;margin-bottom:30px
}

.skill{
display:inline-block;
padding:8px 10px;margin:0 5px 7px 0;
border:1px solid #242424;color:#aaa;
font:9px monospace;
transition:.2s
}

.skill:hover{
border-color:#d8ff3e;
color:#d8ff3e;
transform:translateY(-2px)
}

/* JOURNEY */

.timeline{width:100%}

.timeline-item{
display:grid;grid-template-columns:120px 1fr;
padding:30px 0;
border-top:1px solid #222
}

.timeline-year{
color:#d8ff3e;font:10px monospace
}

.timeline-content h3{
font-size:28px;font-weight:400;
margin:0 0 8px;letter-spacing:-.04em
}

.timeline-content p{
margin:0;color:#666;font:10px/1.7 monospace
}

/* LAB */

.lab-grid{
width:100%;display:grid;
grid-template-columns:repeat(3,1fr);
gap:1px;background:#222
}

.lab-item{
position:relative;min-height:300px;
padding:25px;background:#070707;
overflow:hidden;cursor:pointer;
transition:.3s
}

.lab-item:hover{background:#0d0d0d}

.lab-number{color:#444;font:9px monospace}

.lab-item strong{
position:absolute;left:25px;bottom:25px;
font-size:25px;font-weight:400;
letter-spacing:-.04em
}

/* EXPERIMENTS */

.experiment{
position:absolute;inset:0;
overflow:hidden
}

.particle{
position:absolute;width:3px;height:3px;
background:#d8ff3e;border-radius:50%;
box-shadow:0 0 8px #d8ff3e
}

.exp-center{
position:absolute;left:50%;top:50%;
transform:translate(-50%,-50%);
width:80px;height:80px;
border:1px solid #555;border-radius:50%;
display:flex;align-items:center;
justify-content:center;
color:#777;font:8px monospace
}

/* TOOLS */

.tools{
width:100%;
display:grid;
grid-template-columns:repeat(4,1fr);
gap:1px;background:#222
}

.tool{
min-height:180px;
background:#080808;
padding:22px;
display:flex;
flex-direction:column;
justify-content:space-between;
transition:.25s
}

.tool:hover{
background:#101010;
transform:translateY(-3px)
}

.tool span{
color:#555;font:8px monospace
}

.tool strong{
font-size:18px;font-weight:400
}

.tool button{
border:1px solid #292929;
background:#111;color:#aaa;
padding:8px;font:8px monospace
}

/* TOOL PANEL */

.tool-panel{
margin-top:30px;
border:1px solid #252525;
padding:25px;
background:#080808
}

.tool-input{
width:100%;padding:14px;
background:#050505;
border:1px solid #292929;
color:#fff;outline:none;
margin-bottom:12px
}

.tool-input:focus{border-color:#d8ff3e}

.tool-output{
padding:18px;
background:#050505;
border:1px solid #202020;
font:10px/1.7 monospace;
color:#aaa;
white-space:pre-wrap;
word-break:break-word
}

.color-output{
height:100px;
border:1px solid #333;
margin-bottom:15px;
display:flex;
align-items:flex-end;
padding:12px;
font:10px monospace
}

/* CONTACT */

.contact h2{
margin:0;
font-size:clamp(65px,13vw,190px);
line-height:.82;letter-spacing:-.075em
}

.contact-info{
margin-top:50px;
display:flex;gap:30px;flex-wrap:wrap
}

.contact-link{
border-bottom:1px solid #333;
padding-bottom:8px;
color:#aaa;
font:10px monospace
}

/* FOOTER */

.footer{
position:relative;z-index:2;
padding:30px 6vw;
border-top:1px solid rgba(255,255,255,.08);
display:flex;justify-content:space-between;
color:#444;font:8px monospace;
letter-spacing:.13em
}

/* COMMAND */

.command-overlay{
position:fixed;inset:0;z-index:5000;
background:rgba(0,0,0,.75);
backdrop-filter:blur(12px);
display:flex;justify-content:center;
align-items:flex-start;padding-top:15vh
}

.command{
width:min(520px,calc(100vw - 30px));
background:#0b0b0b;border:1px solid #292929;
box-shadow:0 30px 100px rgba(0,0,0,.8)
}

.command-head{
height:55px;padding:0 18px;
display:flex;align-items:center;
justify-content:space-between;
border-bottom:1px solid #1d1d1d;
color:#777;font:9px monospace
}

.command-head button{
border:0;background:none;color:#555
}

.command-item{
width:100%;height:52px;padding:0 18px;
border:0;border-bottom:1px solid #151515;
background:none;color:#aaa;text-align:left;
font:10px monospace;letter-spacing:.1em
}

.command-item:hover{background:#151515;color:#fff}

/* RESPONSIVE */

@media(max-width:900px){
.nav-links{display:none}
.menu-btn{display:block}
.hero-bottom{flex-direction:column;align-items:flex-start}
.meta{width:100%;justify-content:space-between}
.about-grid{grid-template-columns:1fr;gap:60px}
.skills{grid-template-columns:1fr}
.lab-grid{grid-template-columns:1fr 1fr}
.tools{grid-template-columns:1fr 1fr}
.project{grid-template-columns:45px 1fr}
.project-info{display:none}
}

@media(max-width:600px){
.nav{height:70px}
.available{display:none}
.hero{padding:120px 5vw 60px}
.hero h1{font-size:15vw}
.hero-bottom{margin-top:55px}
.description br{display:none}
.explore{width:100%}
.meta{gap:12px}
.coordinate{display:none}
.section{padding:100px 5vw}
.manifesto p{font-size:13vw}
.project-title{font-size:10vw}
.lab-grid,.tools{grid-template-columns:1fr}
.modal-bg{padding:10px}
.modal-body{padding:25px}
.modal-grid{grid-template-columns:1fr}
.timeline-item{grid-template-columns:75px 1fr}
.footer{flex-direction:column;gap:12px}
}
`;

const projects = [
  {
    title: "PHANTOM",
    type: "CREATIVE",
    year: "2026",
    category: "CREATIVE",
    description:
      "An experimental visual system combining motion, sound, interaction and generative graphics into one immersive experience.",
    tech: "React / Canvas / Motion",
    features: "Audio visualizer / particles / interactive UI",
  },
  {
    title: "AUDIO UNIVERSE",
    type: "AUDIO",
    year: "2026",
    category: "AUDIO",
    description:
      "An audiovisual environment where music controls the visual atmosphere in real time.",
    tech: "Web Audio / Canvas / JavaScript",
    features: "Frequency analysis / visual modes / realtime motion",
  },
  {
    title: "DIGITAL LAB",
    type: "EXPERIMENT",
    year: "2025",
    category: "EXPERIMENTS",
    description:
      "A collection of strange interfaces and creative coding experiments built simply because they could be built.",
    tech: "JavaScript / Canvas / CSS",
    features: "Generative graphics / particles / interaction",
  },
  {
    title: "PERSONAL OS",
    type: "WEB",
    year: "2025",
    category: "WEB",
    description:
      "A personal digital operating system for projects, experiments, identity and creative work.",
    tech: "React / JavaScript / CSS",
    features: "Command system / workspace / modular interface",
  },
];

const skillGroups = [
  {
    title: "DEVELOPMENT",
    items: ["React", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    title: "DESIGN",
    items: ["UI/UX", "Motion", "Interaction", "Typography", "Art Direction"],
  },
  {
    title: "CREATIVE TECH",
    items: [
      "Canvas",
      "Web Audio",
      "Generative Graphics",
      "Particles",
      "Creative Coding",
    ],
  },
];

const journey = [
  ["2024", "STARTED BUILDING", "First serious experiments with web development."],
  ["2025", "EXPLORING", "Moving from normal websites toward creative development."],
  ["2026", "BUILDING LARGER", "Creating interactive systems and audiovisual experiences."],
  ["NOW", "CREATING THE NEXT THING", "Exploring ideas that don't fit inside normal categories."],
];

const labItems = [
  "CURSOR FIELD",
  "GENERATIVE GRID",
  "MAGNETIC TYPE",
  "PARTICLE FLOW",
  "INTERACTIVE CLOCK",
  "GENERATIVE VISUALS",
];

const toolItems = [
  "COLOR PALETTE",
  "GRADIENT",
  "CSS SHADOW",
  "BORDER RADIUS",
  "TYPE PREVIEW",
  "JSON FORMATTER",
  "TEXT STATS",
  "RANDOM IDEA",
];
function AudioVisualizer() {
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const animationRef = useRef(null);

  const [fileName, setFileName] = useState("");
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [sensitivity, setSensitivity] = useState(1.4);
  const [mode, setMode] = useState("BARS");

  const setupAudio = () => {
    if (!audioRef.current) return;

    if (!audioContextRef.current) {
      const AudioContext =
        window.AudioContext || window.webkitAudioContext;

      const ctx = new AudioContext();

      const analyser = ctx.createAnalyser();

      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.82;

      const source = ctx.createMediaElementSource(
        audioRef.current
      );

      source.connect(analyser);
      analyser.connect(ctx.destination);

      audioContextRef.current = ctx;
      analyserRef.current = analyser;
      sourceRef.current = source;
    }

    if (audioContextRef.current.state === "suspended") {
      audioContextRef.current.resume();
    }
  };

  const handleFile = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const url = URL.createObjectURL(file);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = url;
      audioRef.current.load();
    }

    setFileName(file.name);
    setPlaying(false);
  };

  const togglePlay = async () => {
    if (!audioRef.current || !fileName) return;

    setupAudio();

    if (audioRef.current.paused) {
      await audioRef.current.play();
      setPlaying(true);
    } else {
      audioRef.current.pause();
      setPlaying(false);
    }
  };

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const audio = audioRef.current;

    if (!canvas || !audio) return;

    const ctx = canvas.getContext("2d");

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;

      const rect = canvas.getBoundingClientRect();

      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    resize();

    window.addEventListener("resize", resize);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);

      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, width, height);

      const analyser = analyserRef.current;

      if (!analyser) {
        ctx.fillStyle = "#333";
        ctx.font = "10px monospace";
        ctx.textAlign = "center";
        ctx.fillText(
          fileName
            ? "PRESS PLAY TO INITIALIZE AUDIO"
            : "UPLOAD AN AUDIO FILE",
          width / 2,
          height / 2
        );

        return;
      }

      const bufferLength = analyser.frequencyBinCount;

      const frequencyData = new Uint8Array(bufferLength);
      const timeData = new Uint8Array(bufferLength);

      analyser.getByteFrequencyData(frequencyData);
      analyser.getByteTimeDomainData(timeData);

      if (mode === "BARS") {
        drawBars(
          ctx,
          frequencyData,
          width,
          height,
          sensitivity
        );
      }

      if (mode === "WAVE") {
        drawWave(
          ctx,
          timeData,
          width,
          height,
          sensitivity
        );
      }

      if (mode === "CIRCLE") {
        drawCircle(
          ctx,
          frequencyData,
          width,
          height,
          sensitivity
        );
      }

      if (mode === "PARTICLES") {
        drawParticles(
          ctx,
          frequencyData,
          width,
          height,
          sensitivity
        );
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [mode, sensitivity, fileName]);

  return (
    <div className="audio-visualizer">
      <div className="audio-top">
        <div>
          <span className="section-label">
            AUDIO / REALTIME VISUALIZER
          </span>

          <h2>
            SOUND
            <br />
            <span>IN MOTION.</span>
          </h2>
        </div>

        <div className="audio-status">
          <span className={playing ? "audio-live" : ""} />
          {playing ? "LIVE" : "READY"}
        </div>
      </div>

      <div className="visualizer-frame">
        <canvas ref={canvasRef} />
      </div>

      <audio
        ref={audioRef}
        onEnded={() => setPlaying(false)}
      />

      <div className="audio-controls">

        <label className="upload-button">
          + LOAD AUDIO
          <input
            type="file"
            accept="audio/*"
            onChange={handleFile}
            hidden
          />
        </label>

        <button
          className="audio-play"
          onClick={togglePlay}
          disabled={!fileName}
        >
          {playing ? "PAUSE" : "PLAY"}
        </button>

        <div className="audio-file">
          {fileName || "NO FILE LOADED"}
        </div>

      </div>

      <div className="audio-settings">

        <div className="audio-setting">
          <span>MODE</span>

          <div className="mode-buttons">
            {["BARS", "WAVE", "CIRCLE", "PARTICLES"].map(
              (item) => (
                <button
                  key={item}
                  className={
                    mode === item ? "active" : ""
                  }
                  onClick={() => setMode(item)}
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>

        <label className="range-control">
          <span>
            VOLUME
            <b>{Math.round(volume * 100)}%</b>
          </span>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) =>
              setVolume(Number(e.target.value))
            }
          />
        </label>

        <label className="range-control">
          <span>
            SENSITIVITY
            <b>{sensitivity.toFixed(1)}</b>
          </span>

          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={sensitivity}
            onChange={(e) =>
              setSensitivity(Number(e.target.value))
            }
          />
        </label>

      </div>
    </div>
  );
}
function CreativeTools() {
  const [tool, setTool] = useState("palette");
  const [color, setColor] = useState("#d8ff3e");
  const [color2, setColor2] = useState("#8b5cf6");
  const [angle, setAngle] = useState(135);
  const [radius, setRadius] = useState(24);
  const [shadowX, setShadowX] = useState(0);
  const [shadowY, setShadowY] = useState(20);
  const [shadowBlur, setShadowBlur] = useState(50);
  const [shadowOpacity, setShadowOpacity] = useState(35);
  const [text, setText] = useState("DIGITAL UNIVERSE");
  const [json, setJson] = useState('{"name":"Saikoo","type":"creative developer"}');
  const [idea, setIdea] = useState("GENERATE AN IDEA");

  const tools = [
    ["palette", "COLOR PALETTE"],
    ["gradient", "GRADIENT"],
    ["shadow", "CSS SHADOW"],
    ["radius", "RADIUS"],
    ["type", "TYPOGRAPHY"],
    ["json", "JSON"],
    ["stats", "TEXT STATS"],
    ["idea", "RANDOM IDEA"],
  ];

  const randomColor = () =>
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0");

  const generatePalette = () => {
    setColor(randomColor());
    setColor2(randomColor());
  };

  const ideas = [
    "Build a website that reacts to music.",
    "Create a cursor-controlled 3D universe.",
    "Turn weather data into generative art.",
    "Build a digital identity that changes every day.",
    "Create an interactive memory timeline.",
    "Visualize your typing as particles.",
    "Build a website controlled entirely by sound.",
    "Create a generative album cover system.",
  ];

  const formatJSON = () => {
    try {
      setJson(JSON.stringify(JSON.parse(json), null, 2));
    } catch {
      setJson("INVALID JSON");
    }
  };

  const renderTool = () => {
    if (tool === "palette") {
      return (
        <div className="tool-workspace">
          <div
            className="palette-preview"
            style={{
              background: `linear-gradient(135deg, ${color}, ${color2})`,
            }}
          >
            <span>GENERATED PALETTE</span>
          </div>

          <div className="tool-fields">
            <label>
              PRIMARY
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
              <code>{color}</code>
            </label>

            <label>
              SECONDARY
              <input
                type="color"
                value={color2}
                onChange={(e) => setColor2(e.target.value)}
              />
              <code>{color2}</code>
            </label>

            <button onClick={generatePalette}>
              GENERATE PALETTE ↗
            </button>
          </div>
        </div>
      );
    }

    if (tool === "gradient") {
      const gradient = `linear-gradient(${angle}deg, ${color}, ${color2})`;

      return (
        <div className="tool-workspace">
          <div
            className="gradient-preview"
            style={{ background: gradient }}
          />

          <div className="tool-fields">
            <label>
              ANGLE
              <input
                type="range"
                min="0"
                max="360"
                value={angle}
                onChange={(e) => setAngle(e.target.value)}
              />
              <code>{angle}°</code>
            </label>

            <div className="code-output">
              {gradient}
            </div>
          </div>
        </div>
      );
    }

    if (tool === "shadow") {
      const shadow = `${shadowX}px ${shadowY}px ${shadowBlur}px rgba(0,0,0,${shadowOpacity / 100})`;

      return (
        <div className="tool-workspace">
          <div className="shadow-preview">
            <div style={{ boxShadow: shadow }}>
              SHADOW
            </div>
          </div>

          <div className="tool-fields">
            <label>
              X
              <input
                type="range"
                min="-50"
                max="50"
                value={shadowX}
                onChange={(e) => setShadowX(e.target.value)}
              />
              <code>{shadowX}px</code>
            </label>

            <label>
              Y
              <input
                type="range"
                min="-50"
                max="100"
                value={shadowY}
                onChange={(e) => setShadowY(e.target.value)}
              />
              <code>{shadowY}px</code>
            </label>

            <label>
              BLUR
              <input
                type="range"
                min="0"
                max="100"
                value={shadowBlur}
                onChange={(e) => setShadowBlur(e.target.value)}
              />
              <code>{shadowBlur}px</code>
            </label>

            <label>
              OPACITY
              <input
                type="range"
                min="0"
                max="100"
                value={shadowOpacity}
                onChange={(e) =>
                  setShadowOpacity(e.target.value)
                }
              />
              <code>{shadowOpacity}%</code>
            </label>

            <div className="code-output">
              box-shadow: {shadow};
            </div>
          </div>
        </div>
      );
    }

    if (tool === "radius") {
      return (
        <div className="tool-workspace">
          <div className="radius-preview">
            <div
              style={{
                borderRadius: `${radius}px`,
              }}
            >
              RADIUS
            </div>
          </div>

          <div className="tool-fields">
            <label>
              BORDER RADIUS
              <input
                type="range"
                min="0"
                max="100"
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
              />
              <code>{radius}px</code>
            </label>

            <div className="code-output">
              border-radius: {radius}px;
            </div>
          </div>
        </div>
      );
    }

    if (tool === "type") {
      return (
        <div className="tool-workspace">
          <div className="type-preview">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="TYPE SOMETHING..."
            />

            <div>{text}</div>
          </div>
        </div>
      );
    }

    if (tool === "json") {
      return (
        <div className="tool-workspace">
          <textarea
            className="json-editor"
            value={json}
            onChange={(e) => setJson(e.target.value)}
          />

          <button onClick={formatJSON}>
            FORMAT JSON ↗
          </button>
        </div>
      );
    }

    if (tool === "stats") {
      const characters = text.length;
      const words = text.trim()
        ? text.trim().split(/\s+/).length
        : 0;
      const lines = text.split("\n").length;

      return (
        <div className="stats-grid">
          <div>
            <strong>{characters}</strong>
            <span>CHARACTERS</span>
          </div>

          <div>
            <strong>{words}</strong>
            <span>WORDS</span>
          </div>

          <div>
            <strong>{lines}</strong>
            <span>LINES</span>
          </div>
        </div>
      );
    }

    if (tool === "idea") {
      return (
        <div className="idea-tool">
          <div className="idea-result">
            {idea}
          </div>

          <button
            onClick={() =>
              setIdea(
                ideas[
                  Math.floor(Math.random() * ideas.length)
                ]
              )
            }
          >
            GENERATE ↗
          </button>
        </div>
      );
    }

    return null;
  };

  return (
    <section className="creative-tools" id="creative-tools">

      <div className="tools-heading">
        <div>
          <span className="section-label">
            06 / CREATIVE TOOLKIT
          </span>

          <h2>
            TOOLS
            <span>FOR IDEAS.</span>
          </h2>
        </div>

        <p>
          Small utilities for designers,
          developers and people who like
          making things.
        </p>
      </div>

      <div className="tools-layout">

        <aside className="tools-sidebar">
          {tools.map(([id, name], index) => (
            <button
              key={id}
              className={tool === id ? "active" : ""}
              onClick={() => setTool(id)}
            >
              <span>
                0{index + 1}
              </span>

              {name}
            </button>
          ))}
        </aside>

        <main className="tools-main">
          <div className="tool-header">
            <span>
              {tools.find((x) => x[0] === tool)?.[1]}
            </span>

            <span>
              LIVE TOOL
            </span>
          </div>

          {renderTool()}
        </main>

      </div>

    </section>
  );
}

function drawBars(
  ctx,
  data,
  width,
  height,
  sensitivity
) {
  const bars = 64;
  const step = Math.floor(data.length / bars);

  const gap = 3;
  const barWidth = width / bars - gap;

  for (let i = 0; i < bars; i++) {
    const value =
      (data[i * step] / 255) *
      sensitivity;

    const barHeight = Math.min(
      height * 0.8,
      value * height
    );

    const x = i * (barWidth + gap);
    const y = height - barHeight;

    ctx.fillStyle = "#d8ff3e";

    ctx.fillRect(
      x,
      y,
      barWidth,
      barHeight
    );
  }
}

function drawWave(
  ctx,
  data,
  width,
  height,
  sensitivity
) {
  ctx.beginPath();

  const slice = width / data.length;

  for (let i = 0; i < data.length; i++) {
    const value =
      (data[i] - 128) *
      sensitivity;

    const x = i * slice;

    const y =
      height / 2 +
      value * 1.2;

    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }

  ctx.strokeStyle = "#d8ff3e";
  ctx.lineWidth = 2;

  ctx.stroke();
}

function drawCircle(
  ctx,
  data,
  width,
  height,
  sensitivity
) {
  const cx = width / 2;
  const cy = height / 2;

  const radius =
    Math.min(width, height) * 0.22;

  ctx.beginPath();

  for (let i = 0; i < data.length; i += 2) {
    const angle =
      (i / data.length) *
      Math.PI *
      2;

    const value =
      (data[i] / 255) *
      sensitivity;

    const r =
      radius +
      value * radius * 0.8;

    const x =
      cx +
      Math.cos(angle) * r;

    const y =
      cy +
      Math.sin(angle) * r;

    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }

  ctx.closePath();

  ctx.strokeStyle = "#d8ff3e";
  ctx.lineWidth = 2;

  ctx.stroke();

  ctx.beginPath();

  ctx.arc(
    cx,
    cy,
    radius * 0.55,
    0,
    Math.PI * 2
  );

  ctx.strokeStyle =
    "rgba(216,255,62,.2)";

  ctx.stroke();
}

function drawParticles(
  ctx,
  data,
  width,
  height,
  sensitivity
) {
  const count = 100;

  for (let i = 0; i < count; i++) {
    const index =
      i % data.length;

    const value =
      data[index] / 255;

    const angle =
      (i / count) *
      Math.PI *
      2;

    const radius =
      40 +
      value *
        Math.min(width, height) *
        0.35 *
        sensitivity;

    const x =
      width / 2 +
      Math.cos(angle) * radius;

    const y =
      height / 2 +
      Math.sin(angle) * radius;

    const size =
      1 +
      value * 4;

    ctx.beginPath();

    ctx.arc(
      x,
      y,
      size,
      0,
      Math.PI * 2
    );

    ctx.fillStyle =
      `rgba(216,255,62,${0.25 + value})`;

    ctx.fill();
  }
}
function App() {
  const [command, setCommand] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("ALL");
  const [activeLab, setActiveLab] = useState(null);
  const [tool, setTool] = useState(null);
  const [toolInput, setToolInput] = useState("");
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommand(true);
      }

      if (e.key === "Escape") {
        setCommand(false);
        setSelectedProject(null);
        setActiveLab(null);
      }
    };

    window.addEventListener("keydown", key);

    return () => window.removeEventListener("keydown", key);
  }, []);

  const go = (id) => {
    setCommand(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const filteredProjects = useMemo(() => {
    if (filter === "ALL") return projects;

    return projects.filter((p) => p.category === filter);
  }, [filter]);

  const toolOutput = useMemo(() => {
    if (!tool) return "";

    if (tool === "COLOR PALETTE") {
      return "Try this palette:\n#D8FF3E\n#F4F4F1\n#777777\n#181818\n#050505";
    }

    if (tool === "GRADIENT") {
      return "linear-gradient(135deg, #D8FF3E, #050505)";
    }

    if (tool === "CSS SHADOW") {
      return "box-shadow: 0 30px 80px rgba(0,0,0,.45);";
    }

    if (tool === "BORDER RADIUS") {
      return "border-radius: 24px;";
    }

    if (tool === "TYPE PREVIEW") {
      return toolInput || "DIGITAL EXPERIENCES";
    }

    if (tool === "JSON FORMATTER") {
      try {
        return JSON.stringify(JSON.parse(toolInput), null, 2);
      } catch {
        return toolInput
          ? "Invalid JSON"
          : '{ "hello": "universe" }';
      }
    }

    if (tool === "TEXT STATS") {
      const text = toolInput || "Type something above...";
      return `Characters: ${text.length}
Words: ${text.trim() ? text.trim().split(/\\s+/).length : 0}
Lines: ${text ? text.split("\\n").length : 0}`;
    }

    if (tool === "RANDOM IDEA") {
      const ideas = [
        "Build a website that reacts to the weather.",
        "Create a music-controlled 3D interface.",
        "Build a digital room with no buttons.",
        "Make typography behave like particles.",
        "Create a website that changes every minute.",
      ];

      return ideas[Math.floor(Math.random() * ideas.length)];
    }

    return "";
  }, [tool, toolInput]);

  return (
    <>
      <style>{styles}</style>

      {/* CURSOR */}
      <div
        style={{
          position: "fixed",
          left: mouse.x,
          top: mouse.y,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#d8ff3e",
          transform: "translate(-50%,-50%)",
          pointerEvents: "none",
          zIndex: 9998,
          boxShadow: "0 0 15px #d8ff3e",
        }}
      />

      <div className="universe">
        <div className="grid" />
        <div className="noise" />

        <nav className="nav">
          <button className="logo" onClick={() => go("home")}>
            <span className="logo-mark">/</span>
            SAIKOO
          </button>

          <div className="nav-links">
            <button onClick={() => go("work")}>WORK</button>
            <button onClick={() => go("about")}>ABOUT</button>
            <button onClick={() => go("lab")}>LAB</button>
            <button onClick={() => go("tools")}>TOOLS</button>
            <button onClick={() => go("contact")}>CONTACT</button>
          </div>

          <div className="available">
            <span className="available-dot" />
            AVAILABLE
          </div>

          <button
            className="menu-btn"
            onClick={() => setCommand(true)}
          >
            ☰
          </button>
        </nav>

        {/* HERO */}

        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="available-dot" />
              CREATIVE DEVELOPER / DIGITAL UNIVERSE
            </div>

            <h1>I BUILD</h1>
            <h1 className="outline">DIGITAL</h1>
            <h1>
              EXPERIENCES<span className="green">.</span>
            </h1>

            <div className="hero-bottom">
              <div className="description">
                I turn code, motion, sound and ideas into
                <br />
                interactive digital experiences that feel alive.
              </div>

              <button
                className="explore"
                onClick={() => go("work")}
              >
                EXPLORE WORK →
              </button>

              <div className="meta">
                <div className="meta-item">
                  <span className="meta-label">PROJECTS</span>
                  <span className="meta-value">12+</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label">FOCUS</span>
                  <span className="meta-value">CREATIVE TECH</span>
                </div>

                <div className="meta-item">
                  <span className="meta-label">STATUS</span>
                  <span className="meta-value green-text">
                    AVAILABLE
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="coordinate top">
            39° 39' N
            <br />
            66° 57' E
          </div>

          <div className="coordinate bottom">
            DIGITAL UNIVERSE
            <br />
            VERSION 2026.01
          </div>
        </section>

        {/* MANIFESTO */}

        <section className="section">
          <div>
            <div className="section-label">00 / MANIFESTO</div>

            <div className="manifesto">
              <p>
                I DON'T JUST
                <br />
                <span className="muted">BUILD WEBSITES.</span>
                <br />
                I BUILD
                <br />
                EXPERIENCES.
              </p>
            </div>
          </div>
        </section>

        {/* PROJECTS */}

        <section className="section" id="work">
          <div className="work-wrap">
            <div className="section-label">
              01 / SELECTED WORK
            </div>

            <div className="filters">
              {[
                "ALL",
                "WEB",
                "CREATIVE",
                "AUDIO",
                "EXPERIMENTS",
              ].map((item) => (
                <button
                  key={item}
                  className={`filter ${
                    filter === item ? "active" : ""
                  }`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            {filteredProjects.map((project, index) => (
              <button
                key={project.title}
                className="project"
                onClick={() => setSelectedProject(project)}
                style={{
                  width: "100%",
                  background: "transparent",
                  color: "#fff",
                  textAlign: "left",
                }}
              >
                <span className="project-number">
                  0{index + 1}
                </span>

                <span className="project-title">
                  {project.title}
                  <span className="project-arrow">↗</span>
                </span>

                <span className="project-info">
                  {project.type}
                  <br />
                  {project.year}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ABOUT */}

        <section className="section" id="about">
          <div style={{ width: "100%" }}>
            <div className="about-grid">
              <div>
                <div className="section-label">02 / ABOUT</div>

                <p className="about-text">
                  I'm a creative developer focused on building
                  interfaces, experiments and digital experiences
                  where technology becomes part of the art.
                </p>
              </div>

              <div className="obsessed">
                <div className="obsessed-title">
                  CURRENTLY OBSESSED WITH
                </div>

                <div>Creative coding</div>
                <div>Motion</div>
                <div>Interactive audio</div>
                <div>Minimal interfaces</div>
                <div>Experimental ideas</div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}

        <section className="section">
          <div style={{ width: "100%" }}>
            <div className="section-label">
              03 / SKILLS
            </div>

            <div className="skills">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <div className="skill-group-title">
                    {group.title}
                  </div>

                  {group.items.map((skill) => (
                    <span className="skill" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* JOURNEY */}

        <section className="section">
          <div className="timeline">
            <div className="section-label">
              04 / JOURNEY
            </div>

            {journey.map(([year, title, text]) => (
              <div className="timeline-item" key={year}>
                <div className="timeline-year">
                  {year}
                </div>

                <div className="timeline-content">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>


       {/* LAB */}

<section className="section lab-section" id="lab">
  <div style={{ width: "100%" }}>

    <div className="section-label">
      05 / THE LAB
    </div>

    <div className="lab-intro">
      <div>
        <h2>
          EXPERIMENTS
          <br />
          <span>WITHOUT LIMITS.</span>
        </h2>
      </div>

      <p>
        Not everything I build needs to become a product.
        Some things exist simply because I wanted to see
        if I could make them.
      </p>
    </div>

    <div className="lab-grid">

      {labItems.map((item, index) => (
        <div
          className={`lab-item lab-${index + 1} ${
            activeLab === item ? "active" : ""
          }`}
          key={item}
          onClick={() =>
            setActiveLab(
              activeLab === item ? null : item
            )
          }
        >

          <span className="lab-number">
            0{index + 1}
          </span>

          {/* CURSOR FIELD */}
          {index === 0 && (
            <div className="lab-visual cursor-field">
              {Array.from({ length: 24 }).map((_, i) => (
                <span
                  key={i}
                  style={{
                    "--i": i,
                    "--x": `${(i * 37) % 100}%`,
                    "--y": `${(i * 61) % 100}%`,
                  }}
                />
              ))}

              <div className="lab-core">
                MOVE
              </div>
            </div>
          )}

          {/* GENERATIVE GRID */}
          {index === 1 && (
            <div className="lab-visual generative-grid">
              {Array.from({ length: 64 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
          )}

          {/* MAGNETIC TYPE */}
          {index === 2 && (
            <div className="lab-visual magnetic-type">
              <span>TYPE</span>
            </div>
          )}

          {/* PARTICLE FLOW */}
          {index === 3 && (
            <div className="lab-visual particle-flow">
              {Array.from({ length: 18 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
          )}

          {/* CLOCK */}
          {index === 4 && (
            <div className="lab-visual lab-clock">
              <span>{new Date().toLocaleTimeString()}</span>
            </div>
          )}

          {/* GENERATIVE VISUAL */}
          {index === 5 && (
            <div className="lab-visual generative-visual">
              <div />
              <div />
              <div />
              <div />
            </div>
          )}

          <div className="lab-bottom">
            <strong>{item}</strong>

            <span>
              {activeLab === item
                ? "ACTIVE ↗"
                : "OPEN ↗"}
            </span>
          </div>

        </div>
      ))}

    </div>

  </div>
</section>

        {/* TOOLS */}

        <section className="section" id="tools">
          <div style={{ width: "100%" }}>
            <div className="section-label">
              06 / CREATIVE TOOLS
            </div>

            <div className="tools">
              {toolItems.map((item) => (
                <div className="tool" key={item}>
                  <span>UTILITY / 0{toolItems.indexOf(item) + 1}</span>

                  <strong>{item}</strong>

                  <button
                    onClick={() => {
                      setTool(item);
                      setToolInput("");
                    }}
                  >
                    OPEN →
                  </button>
                </div>
              ))}
            </div>

            {tool && (
              <div className="tool-panel">
                <div className="section-label">
                  TOOL / {tool}
                </div>

                {[
                  "TYPE PREVIEW",
                  "JSON FORMATTER",
                  "TEXT STATS",
                ].includes(tool) && (
                  <textarea
                    className="tool-input"
                    rows="5"
                    placeholder="Type or paste something..."
                    value={toolInput}
                    onChange={(e) =>
                      setToolInput(e.target.value)
                    }
                  />
                )}

                {tool === "COLOR PALETTE" && (
                  <div
                    className="color-output"
                    style={{
                      background:
                        "linear-gradient(135deg,#D8FF3E 0%,#D8FF3E 20%,#F4F4F1 20%,#F4F4F1 40%,#777 40%,#777 60%,#181818 60%,#181818 80%,#050505 80%)",
                    }}
                  >
                    #D8FF3E / #F4F4F1 / #777 / #181818 / #050505
                  </div>
                )}

                {tool === "RANDOM IDEA" && (
                  <button
                    className="explore"
                    onClick={() =>
                      setToolInput(String(Date.now()))
                    }
                  >
                    GENERATE IDEA
                  </button>
                )}

                <div className="tool-output">
                  {tool === "RANDOM IDEA"
                    ? toolOutput
                    : toolOutput}
                </div>
              </div>
            )}
          </div>
        </section>
        {/* AUDIO VISUALIZER */}

<section className="section audio-section" id="audio">
  <div style={{ width: "100%" }}>
    <div className="section-label">
      05.5 / AUDIO SYSTEM
    </div>

    <AudioVisualizer />
  </div>
</section>

<CreativeTools />



        {/* CONTACT */}

        <section className="section" id="contact">
          <div>
            <div className="section-label">
              07 / CONTACT
            </div>

            <h2 className="contact">
              HAVE AN
              <br />
              IDEA?
              <br />
              LET'S BUILD
              <br />
              IT<span className="green">.</span>
            </h2>

            <div className="contact-info">
              <span className="contact-link">
                EMAIL / HELLO@EXAMPLE.COM
              </span>

              <span className="contact-link">
                GITHUB / SAIKOO
              </span>

              <span className="contact-link">
                LINKEDIN / SAIKOO
              </span>
            </div>
          </div>
        </section>

        <footer className="footer">
          <span>© 2026 SAIKOO</span>
          <span>CODE × DESIGN × CURIOSITY</span>
          <span>AVAILABLE FOR SELECTED WORK</span>
        </footer>
      </div>

    {selectedProject && (
  <ProjectModal
    project={{
      ...selectedProject,
      number: String(
        filteredProjects.findIndex(
          (p) => p.title === selectedProject.title
        ) + 1
      ).padStart(2, "0"),

      technologies: selectedProject.tech
        ? selectedProject.tech
            .split("/")
            .map((item) => item.trim())
        : [],

      features: selectedProject.features
        ? selectedProject.features
            .split("/")
            .map((item) => item.trim())
        : [],
    }}

    onClose={() => setSelectedProject(null)}

    onNext={() => {
      const currentIndex =
        filteredProjects.findIndex(
          (p) => p.title === selectedProject.title
        );

      const nextIndex =
        (currentIndex + 1) % filteredProjects.length;

      setSelectedProject(
        filteredProjects[nextIndex]
      );
    }}

    onPrev={() => {
      const currentIndex =
        filteredProjects.findIndex(
          (p) => p.title === selectedProject.title
        );

      const prevIndex =
        (currentIndex - 1 + filteredProjects.length) %
        filteredProjects.length;

      setSelectedProject(
        filteredProjects[prevIndex]
      );
    }}
  />
)}

{command && (
  <CommandPalette
    onClose={() => setCommand(false)}
    onNavigate={(id) => go(id)}
  />
)}
      
    </>
  );
}

export default App;