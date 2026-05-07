import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

// ─── DATA ────────────────────────────────────────────────────────────────────

const GIF_IMAGES = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
]

const SERVICES_DATA = [
  { num: "01", name: "3D Modeling", desc: "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations." },
  { num: "02", name: "Rendering", desc: "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life." },
  { num: "03", name: "Motion Design", desc: "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences." },
  { num: "04", name: "Branding", desc: "Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence." },
  { num: "05", name: "Web Design", desc: "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience." },
]

const PROJECTS_DATA = [
  {
    num: "01", name: "Nextlevel Studio", type: "Client",
    col1img1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    col1img2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    col2img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
  },
  {
    num: "02", name: "Aura Brand Identity", type: "Personal",
    col1img1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
    col1img2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    col2img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
  },
  {
    num: "03", name: "Solaris Digital", type: "Client",
    col1img1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
    col1img2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    col2img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
  },
]

// ─── STYLE TOKENS ────────────────────────────────────────────────────────────

const GRADIENT_TEXT = {
  background: "linear-gradient(180deg, #646973 0%, #BBCCD7 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
  display: "inline-block",
}

const HEADING = {
  ...GRADIENT_TEXT,
  fontWeight: 900,
  textTransform: "uppercase",
  lineHeight: 1,
  letterSpacing: "-0.02em",
  textAlign: "center",
  fontSize: "clamp(3rem, 12vw, 160px)",
}

const KANIT = { fontFamily: "'Kanit', sans-serif" }

// ─── REUSABLE COMPONENTS ─────────────────────────────────────────────────────

const FadeIn = ({ children, delay = 0, duration = 0.7, x = 0, y = 30, style, ...rest }) => (
  <motion.div
    initial={{ opacity: 0, x, y }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: "50px", amount: 0 }}
    transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    style={style}
    {...rest}
  >
    {children}
  </motion.div>
)

function Magnet({ children, padding = 100, strength = 3, activeTransition = "transform 0.3s ease-out", inactiveTransition = "transform 0.6s ease-in-out" }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    const onMove = (e) => {
      if (!ref.current) return
      const r = ref.current.getBoundingClientRect()
      const inside =
        e.clientX > r.left - padding && e.clientX < r.right + padding &&
        e.clientY > r.top - padding && e.clientY < r.bottom + padding
      if (inside) {
        setActive(true)
        setPos({ x: (e.clientX - (r.left + r.width / 2)) / strength, y: (e.clientY - (r.top + r.height / 2)) / strength })
      } else {
        setActive(false)
        setPos({ x: 0, y: 0 })
      }
    }
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [padding, strength])

  return (
    <div ref={ref} style={{ transform: `translate3d(${pos.x}px,${pos.y}px,0)`, transition: active ? activeTransition : inactiveTransition, willChange: "transform", display: "inline-block" }}>
      {children}
    </div>
  )
}

function AnimatedChar({ char, scrollYProgress, rangeStart, rangeEnd }) {
  const opacity = useTransform(scrollYProgress, [rangeStart, rangeEnd], [0.15, 1])
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ opacity: 0.15 }}>{char}</span>
      <motion.span style={{ opacity, position: "absolute", top: 0, left: 0 }}>{char}</motion.span>
    </span>
  )
}

function AnimatedText({ text, style }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] })
  const chars = [...text]
  return (
    <p ref={ref} style={{ ...KANIT, ...style }}>
      {chars.map((char, i) => {
        if (char === " ") return <span key={i}> </span>
        const start = i / chars.length
        const end = (i + 1) / chars.length
        return <AnimatedChar key={i} char={char} scrollYProgress={scrollYProgress} rangeStart={start} rangeEnd={end} />
      })}
    </p>
  )
}

function ContactButton() {
  return (
    <button style={{
      ...KANIT,
      background: "linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)",
      boxShadow: "0px 4px 4px rgba(181,1,167,0.25), inset 4px 4px 12px #7721B1",
      outline: "2px solid white",
      outlineOffset: "-3px",
      borderRadius: "9999px",
      border: "none",
      color: "white",
      fontWeight: 500,
      textTransform: "uppercase",
      letterSpacing: "0.1em",
      padding: "clamp(0.75rem,1vw,1rem) clamp(2rem,2.5vw,3rem)",
      fontSize: "clamp(0.75rem,1vw,1rem)",
      cursor: "pointer",
      whiteSpace: "nowrap",
    }}>
      Contact Me
    </button>
  )
}

function LiveProjectButton() {
  const [hov, setHov] = useState(false)
  return (
    <button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        ...KANIT,
        background: hov ? "rgba(215,226,234,0.1)" : "transparent",
        border: "2px solid #D7E2EA",
        borderRadius: "9999px",
        color: "#D7E2EA",
        fontWeight: 500,
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        padding: "0.75rem 2rem",
        fontSize: "clamp(0.8rem,1vw,1rem)",
        cursor: "pointer",
        whiteSpace: "nowrap",
        transition: "background 0.2s",
        flexShrink: 0,
      }}>
      Live Project
    </button>
  )
}

// ─── SECTIONS ────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section style={{ height: "100vh", display: "flex", flexDirection: "column", position: "relative", overflowX: "clip", background: "#0C0C0C" }}>
      {/* Navbar */}
      <FadeIn delay={0} y={-20} style={{ width: "100%", zIndex: 20 }}>
        <nav style={{ display: "flex", justifyContent: "space-between", padding: "clamp(1rem,2vw,2rem) clamp(1.5rem,2.5vw,2.5rem)" }}>
          {["About", "Price", "Projects", "Contact"].map(link => (
            <NavLink key={link}>{link}</NavLink>
          ))}
        </nav>
      </FadeIn>

      {/* Portrait — absolutely centered bottom */}
      <FadeIn delay={0.6} y={30} style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", bottom: 0, zIndex: 10 }}>
        <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
            alt="Jack"
            style={{ width: "clamp(280px,35vw,520px)", display: "block" }}
          />
        </Magnet>
      </FadeIn>

      {/* Hero Heading */}
      <div style={{ overflow: "hidden" }}>
        <FadeIn delay={0.15} y={40}>
          <h1 style={{
            ...GRADIENT_TEXT,
            fontSize: "clamp(13vw,17.5vw,17.5vw)",
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            whiteSpace: "nowrap",
            width: "100%",
            textAlign: "center",
            marginTop: "clamp(-0.5rem,-1vw,-1.5rem)",
            ...KANIT,
          }}>
            Hi, i&apos;m jack
          </h1>
        </FadeIn>
      </div>

      {/* Bottom bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", padding: "0 clamp(1.5rem,2.5vw,2.5rem) clamp(1.5rem,2vw,2rem)", marginTop: "auto", position: "relative", zIndex: 20 }}>
        <FadeIn delay={0.35} y={20}>
          <p style={{
            ...KANIT,
            color: "#D7E2EA",
            fontWeight: 300,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            lineHeight: 1.35,
            fontSize: "clamp(0.75rem,1.4vw,1.5rem)",
            maxWidth: "clamp(160px,18vw,260px)",
          }}>
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}

function NavLink({ children }) {
  const [hov, setHov] = useState(false)
  return (
    <a
      href="#"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        ...KANIT,
        color: "#D7E2EA",
        fontWeight: 500,
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        fontSize: "clamp(0.875rem,1.4vw,1.4rem)",
        textDecoration: "none",
        opacity: hov ? 0.7 : 1,
        transition: "opacity 0.2s",
      }}
    >{children}</a>
  )
}

function MarqueeSection() {
  const sectionRef = useRef(null)
  const [offset, setOffset] = useState(0)
  const row1 = GIF_IMAGES.slice(0, 11)
  const row2 = GIF_IMAGES.slice(11)
  const triple = (arr) => [...arr, ...arr, ...arr]

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const sectionTop = window.scrollY + rect.top
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const imgStyle = { width: 420, height: 270, borderRadius: 16, objectFit: "cover", flexShrink: 0 }

  return (
    <section ref={sectionRef} style={{ background: "#0C0C0C", paddingTop: "clamp(6rem,10vw,10rem)", paddingBottom: "2.5rem", overflow: "hidden" }}>
      <div style={{ transform: `translateX(${offset - 200}px)`, display: "flex", gap: 12, willChange: "transform" }}>
        {triple(row1).map((src, i) => <img key={i} src={src} loading="lazy" style={imgStyle} alt="" />)}
      </div>
      <div style={{ marginTop: 12, transform: `translateX(${-(offset - 200)}px)`, display: "flex", gap: 12, willChange: "transform" }}>
        {triple(row2).map((src, i) => <img key={i} src={src} loading="lazy" style={imgStyle} alt="" />)}
      </div>
    </section>
  )
}

function AboutSection() {
  const decorBase = { position: "absolute" }
  return (
    <section style={{ minHeight: "100vh", position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "clamp(5rem,8vw,8rem) clamp(1.25rem,5vw,2.5rem)", background: "#0C0C0C", overflow: "hidden" }}>
      {/* Decorative corners */}
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} style={{ ...decorBase, top: "4%", left: "clamp(1%,4%,4%)" }}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" style={{ width: "clamp(120px,15vw,210px)" }} alt="" />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} style={{ ...decorBase, bottom: "8%", left: "clamp(3%,10%,10%)" }}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" style={{ width: "clamp(100px,13vw,180px)" }} alt="" />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} style={{ ...decorBase, top: "4%", right: "clamp(1%,4%,4%)" }}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" style={{ width: "clamp(120px,15vw,210px)" }} alt="" />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} style={{ ...decorBase, bottom: "8%", right: "clamp(3%,10%,10%)" }}>
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" style={{ width: "clamp(130px,16vw,220px)" }} alt="" />
      </FadeIn>

      {/* Content */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(2.5rem,5vw,4rem)", zIndex: 1, width: "100%" }}>
        <FadeIn delay={0} y={40}>
          <h2 style={{ ...HEADING, ...KANIT }}>About me</h2>
        </FadeIn>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(4rem,6vw,6rem)" }}>
          <AnimatedText
            text="With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"
            style={{ color: "#D7E2EA", fontWeight: 500, textAlign: "center", lineHeight: 1.6, maxWidth: 560, fontSize: "clamp(1rem,2vw,1.35rem)" }}
          />
          <ContactButton />
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section style={{ background: "#FFFFFF", borderRadius: "clamp(40px,5vw,60px) clamp(40px,5vw,60px) 0 0", padding: "clamp(5rem,8vw,8rem) clamp(1.25rem,5vw,2.5rem)" }}>
      <FadeIn y={40}>
        <h2 style={{ ...KANIT, fontSize: "clamp(3rem,12vw,160px)", fontWeight: 900, textTransform: "uppercase", textAlign: "center", color: "#0C0C0C", lineHeight: 1, letterSpacing: "-0.02em", marginBottom: "clamp(4rem,7vw,7rem)" }}>Services</h2>
      </FadeIn>
      <div style={{ maxWidth: "64rem", margin: "0 auto" }}>
        {SERVICES_DATA.map((s, i) => (
          <FadeIn key={s.num} delay={i * 0.1} y={30}>
            <div style={{
              display: "flex",
              gap: "clamp(1rem,2.5vw,2rem)",
              alignItems: "flex-start",
              padding: "clamp(2rem,3vw,3rem) 0",
              borderTop: "1px solid rgba(12,12,12,0.15)",
              borderBottom: i === SERVICES_DATA.length - 1 ? "1px solid rgba(12,12,12,0.15)" : "none",
            }}>
              <span style={{ ...KANIT, fontSize: "clamp(3rem,10vw,140px)", fontWeight: 900, color: "#0C0C0C", lineHeight: 1, flexShrink: 0, opacity: 0.12 }}>{s.num}</span>
              <div style={{ paddingTop: "0.5rem" }}>
                <div style={{ ...KANIT, fontWeight: 500, textTransform: "uppercase", fontSize: "clamp(1rem,2.2vw,2.1rem)", color: "#0C0C0C", marginBottom: "0.4rem" }}>{s.name}</div>
                <div style={{ ...KANIT, fontWeight: 300, lineHeight: 1.6, maxWidth: "42rem", fontSize: "clamp(0.85rem,1.6vw,1.25rem)", opacity: 0.6, color: "#0C0C0C" }}>{s.desc}</div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project, index, total, progress }) {
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scaleStart = (index + 1) / total
  const scale = useTransform(progress, [scaleStart, 1], [1, targetScale])
  const topOffset = 96 + index * 28
  const br = "clamp(32px,4vw,52px)"

  return (
    <div style={{ height: "85vh" }}>
      <motion.div style={{
        position: "sticky",
        top: topOffset,
        scale,
        transformOrigin: "top center",
        background: "#0C0C0C",
        border: "2px solid #D7E2EA",
        borderRadius: br,
        padding: "clamp(1rem,2vw,2rem)",
        overflow: "hidden",
      }}>
        {/* Top row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "clamp(0.75rem,1.5vw,1.25rem)", gap: "1rem", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "clamp(0.5rem,1.5vw,1.5rem)" }}>
            <span style={{ ...KANIT, fontSize: "clamp(2.5rem,8vw,100px)", fontWeight: 900, color: "#D7E2EA", lineHeight: 1, opacity: 0.25 }}>{project.num}</span>
            <div>
              <div style={{ ...KANIT, color: "#D7E2EA", opacity: 0.55, fontSize: "clamp(0.7rem,1.1vw,0.95rem)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{project.type}</div>
              <div style={{ ...KANIT, color: "#D7E2EA", fontWeight: 700, fontSize: "clamp(1rem,2.5vw,2rem)", textTransform: "uppercase", letterSpacing: "0.02em" }}>{project.name}</div>
            </div>
          </div>
          <LiveProjectButton />
        </div>

        {/* Image grid */}
        <div style={{ display: "flex", gap: 10, height: "clamp(280px,36vw,580px)" }}>
          <div style={{ width: "40%", display: "flex", flexDirection: "column", gap: 10 }}>
            <img src={project.col1img1} alt="" loading="lazy" style={{ width: "100%", height: "clamp(130px,16vw,230px)", objectFit: "cover", borderRadius: br, flexShrink: 0 }} />
            <img src={project.col1img2} alt="" loading="lazy" style={{ width: "100%", flex: 1, objectFit: "cover", borderRadius: br, minHeight: 0 }} />
          </div>
          <div style={{ width: "60%" }}>
            <img src={project.col2img} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: br }} />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function ProjectsSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] })

  return (
    <section ref={containerRef} style={{
      background: "#0C0C0C",
      borderRadius: "clamp(40px,5vw,60px) clamp(40px,5vw,60px) 0 0",
      marginTop: "clamp(-3rem,-3.5vw,-2.5rem)",
      position: "relative",
      zIndex: 10,
      padding: "clamp(5rem,8vw,8rem) clamp(1.25rem,5vw,2.5rem) 4rem",
    }}>
      <FadeIn y={40}>
        <h2 style={{ ...HEADING, ...KANIT, marginBottom: "clamp(3rem,5vw,5rem)" }}>Project</h2>
      </FadeIn>
      {PROJECTS_DATA.map((p, i) => (
        <ProjectCard key={p.num} project={p} index={i} total={PROJECTS_DATA.length} progress={scrollYProgress} />
      ))}
    </section>
  )
}

// ─── ROOT ────────────────────────────────────────────────────────────────────

export default function App() {
  useEffect(() => {
    const link = document.createElement("link")
    link.href = "https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap"
    link.rel = "stylesheet"
    document.head.appendChild(link)

    const style = document.createElement("style")
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html, body, #root { background: #0C0C0C !important; }
      ::selection { background: rgba(182,0,168,0.4); color: #fff; }
    `
    document.head.appendChild(style)
    return () => {
      try { document.head.removeChild(link) } catch {}
      try { document.head.removeChild(style) } catch {}
    }
  }, [])

  return (
    <div style={{ background: "#0C0C0C", fontFamily: "'Kanit', sans-serif", overflowX: "clip", minHeight: "100vh" }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </div>
  )
}
