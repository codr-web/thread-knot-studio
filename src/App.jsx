import { motion } from "framer-motion";

const workshops = [
  {
    title: "Beginner Crochet",
    description:
      "Learn elegant foundational stitches and create your first handmade crochet pieces beautifully.",
  },
  {
    title: "Weekend Workshops",
    description:
      "Relaxing creative weekend sessions focused on mindfulness and handmade artistry.",
  },
  {
    title: "Advanced Pattern Making",
    description:
      "Master premium crochet techniques and create intricate boutique-style designs.",
  },
];

const gallery = [
  "https://images.pexels.com/photos/35603668/pexels-photo-35603668.jpeg",
  "https://images.pexels.com/photos/37255645/pexels-photo-37255645.jpeg",
  "https://images.pexels.com/photos/4601228/pexels-photo-4601228.jpeg",
  "https://images.pexels.com/photos/7585768/pexels-photo-7585768.jpeg",
  "https://images.pexels.com/photos/37097415/pexels-photo-37097415.jpeg",
  "https://images.pexels.com/photos/31546148/pexels-photo-31546148.jpeg",
];

const testimonials = [
  {
    name: "Sophia Reed",
    text: "The workshops feel calming, artistic, and luxurious. Every session inspires creativity beautifully.",
  },
  {
    name: "Aarushi Mehta",
    text: "Thread & Knot Studio completely changed the way I experience handmade art and mindful creativity.",
  },
  {
    name: "Mira Kapoor",
    text: "The atmosphere is dreamy and warm. It genuinely feels like a Pinterest luxury art studio.",
  },
];

export default function App() {
  return (
    <div className="bg-[#FCFAFF] text-[#433046] overflow-hidden min-h-screen">

      {/* BACKGROUND BLOBS */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 left-0 w-80 h-80 bg-[#D16BA5]/20 rounded-full blur-[120px]"
      />

      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-[#A88BEB]/25 rounded-full blur-[140px]"
      />

      {/* NAVBAR */}
      <nav className="relative z-20 flex justify-between items-center px-6 lg:px-20 py-8">

        <h1 className="text-2xl font-light tracking-wide">
          Thread & Knot
        </h1>

        <button className="bg-[#D16BA5] text-white px-6 py-3 rounded-full hover:scale-105 transition duration-300 shadow-lg">
          Join Workshop
        </button>

      </nav>

      {/* HERO */}
      <section className="relative px-6 lg:px-20 py-12 lg:py-20 min-h-[90vh] flex items-center">

        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-8 relative z-10"
          >

            <div className="inline-block bg-[#F5E9FF] px-5 py-2 rounded-full text-sm tracking-wide text-[#7A5EA8] border border-white/50 shadow-md">
              Luxury Crochet & Handmade Art Studio
            </div>

            <h1 className="text-5xl md:text-7xl leading-tight font-light">
              Learn the Art of
              <span className="block italic text-[#C77DFF]">
                Crochet
              </span>
            </h1>

            <p className="text-lg leading-relaxed text-[#6B5673] max-w-xl">
              Discover slow living through handmade creativity, calming
              workshops, and premium crochet artistry inspired by dreamy
              boutique aesthetics.
            </p>

            <div className="flex gap-4 flex-wrap">

              <motion.button
                whileHover={{
                  y: -4,
                  boxShadow: "0 20px 35px rgba(209,107,165,0.25)",
                }}
                className="bg-[#D16BA5] text-white px-8 py-4 rounded-full transition duration-300"
              >
                Join a Workshop
              </motion.button>

              <button className="border border-[#A88BEB] px-8 py-4 rounded-full hover:bg-[#F5E9FF] transition duration-300">
                Explore Gallery
              </button>

            </div>

          </motion.div>

          {/* HERO IMAGES */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >

            <div className="grid grid-cols-2 gap-5">

              <img
                src={gallery[0]}
                alt=""
                className="rounded-[2rem] h-[450px] object-cover shadow-2xl"
              />

              <div className="space-y-5 mt-10">

                <img
                  src={gallery[1]}
                  alt=""
                  className="rounded-[2rem] h-[210px] object-cover shadow-xl"
                />

                <img
                  src={gallery[2]}
                  alt=""
                  className="rounded-[2rem] h-[210px] object-cover shadow-xl"
                />

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* ABOUT */}
      <section className="px-6 lg:px-20 py-24 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-[2.5rem] p-10 lg:p-16 shadow-2xl"
        >

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div className="relative">

              <img
                src={gallery[3]}
                alt=""
                className="rounded-[2rem] h-[550px] w-full object-cover shadow-2xl"
              />

              <div className="absolute -bottom-6 -right-6 bg-white/80 backdrop-blur-xl p-6 rounded-[2rem] shadow-xl max-w-xs">

                <p className="text-sm uppercase tracking-[0.2em] text-[#D16BA5] mb-2">
                  Slow Living
                </p>

                <p className="text-[#6B5673] leading-relaxed">
                  Handmade artistry designed to inspire mindfulness,
                  creativity, and beautiful intentional living.
                </p>

              </div>

            </div>

            <div className="space-y-8">

              <div>

                <p className="uppercase tracking-[0.25em] text-sm text-[#D16BA5] mb-4">
                  About The Studio
                </p>

                <h2 className="text-4xl md:text-6xl font-light leading-tight">
                  Crafted with warmth,
                  <span className="block italic text-[#A88BEB]">
                    creativity & care
                  </span>
                </h2>

              </div>

              <p className="text-lg leading-relaxed text-[#6B5673]">
                Thread & Knot Studio is a calming creative sanctuary where
                handmade craftsmanship meets elegant modern artistry.
              </p>

              <p className="text-lg leading-relaxed text-[#6B5673]">
                Every workshop is designed to help you slow down, reconnect
                with creativity, and experience the beauty of handcrafted
                crochet in a warm boutique-inspired environment.
              </p>

            </div>

          </div>

        </motion.div>

      </section>

      <div className="grid md:grid-cols-3 gap-8">

  {/* BEGINNER */}
  <motion.div
    whileHover={{
      y: -12,
      rotate: -1,
    }}
    transition={{ duration: 0.3 }}
    className="relative bg-white/70 backdrop-blur-xl rounded-[2.8rem] p-8 shadow-2xl border border-white/50 overflow-hidden"
  >

    {/* FLOATING EMOJI */}
    <motion.div
      animate={{
        y: [0, -10, 0],
        rotate: [0, 8, -8, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
      }}
      className="absolute top-6 right-6 text-4xl"
    >
      🧶
    </motion.div>

    {/* LEVEL ICON */}
    <div className="w-20 h-20 rounded-[2rem] bg-gradient-to-br from-pink-200 to-yellow-100 mb-8 flex items-center justify-center text-3xl shadow-lg">
      🌱
    </div>

    {/* LEVEL TAG */}
    <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm mb-6">
      Beginner Friendly
    </div>

    <h3 className="text-3xl mb-4">
      Beginner Crochet
    </h3>

    <p className="text-[#6B5673] leading-relaxed mb-8 text-lg">
      Learn elegant foundational stitches and create your first handmade crochet pieces beautifully.
    </p>

    {/* SKILL BAR */}
    <div className="mb-8">

      <div className="flex justify-between text-sm mb-3 text-[#6B5673]">
        <span>Skill Level</span>
        <span>Easy Peasy ✨</span>
      </div>

      <div className="h-4 bg-pink-100 rounded-full overflow-hidden">

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "35%" }}
          transition={{ duration: 1.5 }}
          className="h-full bg-gradient-to-r from-pink-300 to-yellow-200 rounded-full"
        />

      </div>

    </div>

    <button className="border border-[#D16BA5] px-6 py-3 rounded-full hover:bg-[#D16BA5] hover:text-white transition duration-300">
      Learn More
    </button>

  </motion.div>

  {/* INTERMEDIATE */}
  <motion.div
    whileHover={{
      y: -12,
      scale: 1.02,
    }}
    transition={{ duration: 0.3 }}
    className="relative bg-gradient-to-br from-[#F8F0FF] to-white rounded-[2.8rem] p-8 shadow-2xl border border-white/50 overflow-hidden"
  >

    {/* FLOATING EMOJI */}
    <motion.div
      animate={{
        y: [0, -12, 0],
        rotate: [0, -10, 10, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
      }}
      className="absolute top-6 right-6 text-4xl"
    >
      🪡
    </motion.div>

    {/* ICON */}
    <div className="w-20 h-20 rounded-[2rem] bg-gradient-to-br from-purple-200 to-pink-200 mb-8 flex items-center justify-center text-3xl shadow-lg">
      🌸
    </div>

    {/* LEVEL */}
    <div className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm mb-6">
      Intermediate Magic
    </div>

    <h3 className="text-3xl mb-4">
      Weekend Workshops
    </h3>

    <p className="text-[#6B5673] leading-relaxed mb-8 text-lg">
      Relaxing creative weekend sessions focused on mindfulness and handmade artistry.
    </p>

    {/* SKILL BAR */}
    <div className="mb-8">

      <div className="flex justify-between text-sm mb-3 text-[#6B5673]">
        <span>Skill Level</span>
        <span>Creative Flow 💫</span>
      </div>

      <div className="h-4 bg-purple-100 rounded-full overflow-hidden">

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "65%" }}
          transition={{ duration: 1.5 }}
          className="h-full bg-gradient-to-r from-[#C77DFF] to-pink-300 rounded-full"
        />

      </div>

    </div>

    <button className="border border-[#A88BEB] px-6 py-3 rounded-full hover:bg-[#A88BEB] hover:text-white transition duration-300">
      Learn More
    </button>

  </motion.div>

  {/* PRO */}
  <motion.div
    whileHover={{
      y: -12,
      rotate: 1,
    }}
    transition={{ duration: 0.3 }}
    className="relative bg-white/70 backdrop-blur-xl rounded-[2.8rem] p-8 shadow-2xl border border-white/50 overflow-hidden"
  >

    {/* FLOATING EMOJI */}
    <motion.div
      animate={{
        y: [0, -14, 0],
        rotate: [0, 12, -12, 0],
      }}
      transition={{
        duration: 4.5,
        repeat: Infinity,
      }}
      className="absolute top-6 right-6 text-4xl"
    >
      👑
    </motion.div>

    {/* ICON */}
    <div className="w-20 h-20 rounded-[2rem] bg-gradient-to-br from-yellow-100 to-pink-200 mb-8 flex items-center justify-center text-3xl shadow-lg">
      ✨
    </div>

    {/* LEVEL */}
    <div className="inline-block bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm mb-6">
      Pro Artist Mode
    </div>

    <h3 className="text-3xl mb-4">
      Advanced Pattern Making
    </h3>

    <p className="text-[#6B5673] leading-relaxed mb-8 text-lg">
      Master premium crochet techniques and create intricate boutique-style designs.
    </p>

    {/* SKILL BAR */}
    <div className="mb-8">

      <div className="flex justify-between text-sm mb-3 text-[#6B5673]">
        <span>Skill Level</span>
        <span>Crochet Wizard 🪄</span>
      </div>

      <div className="h-4 bg-yellow-100 rounded-full overflow-hidden">

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "95%" }}
          transition={{ duration: 1.5 }}
          className="h-full bg-gradient-to-r from-yellow-300 to-pink-300 rounded-full"
        />

      </div>

    </div>

    <button className="border border-[#D16BA5] px-6 py-3 rounded-full hover:bg-[#D16BA5] hover:text-white transition duration-300">
      Learn More
    </button>

  </motion.div>

</div>

      {/* PREMIUM GALLERY */}
      <section className="px-6 lg:px-20 py-28 relative overflow-hidden">

        <div className="absolute top-20 left-10 w-72 h-72 bg-[#D16BA5]/10 rounded-full blur-[120px]"></div>

        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#A88BEB]/10 rounded-full blur-[140px]"></div>

        <div className="text-center max-w-3xl mx-auto mb-24 relative z-10">

          <p className="uppercase tracking-[0.25em] text-sm text-[#D16BA5] mb-4">
            Student Creations
          </p>

          <h2 className="text-5xl md:text-7xl font-light leading-tight mb-6">
            Handmade beauty
            <span className="block italic text-[#A88BEB]">
              in every stitch
            </span>
          </h2>

          <p className="text-lg text-[#6B5673] leading-relaxed">
            Every piece tells a soft story of creativity, patience,
            craftsmanship, and artistic expression.
          </p>

        </div>

        <div className="grid lg:grid-cols-12 gap-6 relative z-10">

          <motion.div
            whileHover={{ y: -10 }}
            className="lg:col-span-5 relative group overflow-hidden rounded-[3rem] shadow-2xl h-[650px]"
          >

            <img
              src={gallery[0]}
              alt=""
              className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

            <div className="absolute bottom-8 left-8">

              <div className="bg-white/20 backdrop-blur-xl border border-white/30 px-5 py-3 rounded-full text-white text-sm mb-4 inline-block">
                Slow Handmade Living
              </div>

              <h3 className="text-white text-3xl font-light">
                Luxury Crochet Artistry
              </h3>

            </div>

          </motion.div>

          <div className="lg:col-span-7 grid md:grid-cols-2 gap-6">

            <motion.div
              whileHover={{ y: -8 }}
              className="relative overflow-hidden rounded-[2.5rem] shadow-2xl h-[310px] group"
            >

              <img
                src={gallery[1]}
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

              <div className="absolute bottom-6 left-6 text-white">

                <p className="text-sm uppercase tracking-widest mb-2">
                  Creative Workshops
                </p>

                <h3 className="text-2xl font-light">
                  Calm & Cozy Sessions
                </h3>

              </div>

            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="relative overflow-hidden rounded-[2.5rem] shadow-2xl h-[310px] group mt-10"
            >

              <img
                src={gallery[2]}
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-xl border border-white/30 px-4 py-2 rounded-full text-white text-sm">
                Handmade Fashion
              </div>

            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden rounded-[2.5rem] shadow-2xl h-[380px] group -mt-6"
            >

              <img
                src={gallery[3]}
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

              <div className="absolute bottom-6 left-6 text-white">

                <h3 className="text-2xl font-light mb-2">
                  Artistic Handmade Pieces
                </h3>

                <p className="text-sm text-white/80">
                  Warm crochet moments and boutique aesthetics.
                </p>

              </div>

            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden rounded-[2.5rem] shadow-2xl h-[380px] group"
            >

              <img
                src={gallery[4]}
                alt=""
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute top-6 left-6 bg-[#D16BA5]/80 backdrop-blur-xl px-4 py-2 rounded-full text-white text-sm shadow-xl">
                Creative Energy
              </div>

            </motion.div>

          </div>

        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative z-20 max-w-5xl mx-auto mt-20"
        >

          <div className="bg-white/60 backdrop-blur-2xl border border-white/40 rounded-[3rem] p-10 lg:p-14 shadow-2xl">

            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <div>

                <p className="uppercase tracking-[0.25em] text-sm text-[#D16BA5] mb-5">
                  Featured Craftsmanship
                </p>

                <h3 className="text-4xl md:text-5xl font-light leading-tight mb-6">
                  Every handmade piece carries
                  <span className="block italic text-[#A88BEB]">
                    warmth & personality
                  </span>
                </h3>

                <p className="text-lg text-[#6B5673] leading-relaxed">
                  Our students create elegant crochet pieces inspired by
                  creativity, softness, and modern handmade luxury aesthetics.
                </p>

              </div>

              <motion.div
                whileHover={{ rotate: -2, scale: 1.02 }}
                className="overflow-hidden rounded-[2.5rem] shadow-2xl"
              >

                <img
                  src={gallery[5]}
                  alt=""
                  className="w-full h-[420px] object-cover"
                />

              </motion.div>

            </div>

          </div>

        </motion.div>

      </section>

      {/* TESTIMONIALS */}
      <section className="px-6 lg:px-20 py-24 bg-gradient-to-b from-[#F7F0FF] to-[#FFF7DB] relative z-10">

        <div className="text-center max-w-3xl mx-auto mb-20">

          <p className="uppercase tracking-[0.25em] text-sm text-[#D16BA5] mb-4">
            Testimonials
          </p>

          <h2 className="text-4xl md:text-6xl font-light leading-tight mb-6">
            Loved by creative souls
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
              }}
              className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-[2.5rem] p-8 shadow-2xl"
            >

              <div className="flex gap-1 mb-6 text-[#FFE08A] text-xl">
                ★ ★ ★ ★ ★
              </div>

              <p className="text-[#6B5673] leading-relaxed mb-8 text-lg">
                “{item.text}”
              </p>

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D16BA5]/40 to-[#A88BEB]/40"></div>

                <div>
                  <h3 className="text-lg">
                    {item.name}
                  </h3>

                  <p className="text-sm text-[#7A5EA8]">
                    Crochet Student
                  </p>
                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </section>

      {/* CTA */}
<section className="px-6 lg:px-20 py-24 relative z-10">

  <motion.div
    whileHover={{ scale: 1.01 }}
    className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#D16BA5]/80 via-[#A88BEB]/70 to-[#FFE08A]/70 p-10 lg:p-16 shadow-2xl"
  >

    {/* GLOW */}
    <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-white/20 rounded-full blur-[120px]"></div>

    <div className="grid lg:grid-cols-2 gap-14 items-center relative z-10">

      {/* LEFT CONTENT */}
      <div>

        <p className="uppercase tracking-[0.25em] text-sm text-white/80 mb-6">
          Join The Studio
        </p>

        <h2 className="text-4xl md:text-7xl font-light leading-tight mb-8 text-white">
          Start your
          <span className="block italic">
            creative journey
          </span>
        </h2>

        <p className="text-lg md:text-xl leading-relaxed text-white/90 mb-10 max-w-2xl">
          Discover calming crochet workshops, handmade artistry,
          and a dreamy boutique-inspired creative experience.
        </p>

        <div className="flex gap-4 flex-wrap">

          <motion.button
            whileHover={{
              y: -4,
            }}
            className="bg-white text-[#433046] px-8 py-4 rounded-full shadow-xl"
          >
            Join a Workshop
          </motion.button>

          <button className="bg-white/20 backdrop-blur-xl text-white px-8 py-4 rounded-full border border-white/30 hover:bg-white/30 transition">
            Contact Us
          </button>

        </div>

      </div>

      {/* RIGHT IMAGE SIDE */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative"
      >

        {/* MAIN IMAGE */}
        <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">

          <img
            src={gallery[5]}
            alt=""
            className="w-full h-[520px] object-cover hover:scale-105 transition duration-700"
          />

        </div>

        {/* FLOATING GLASS CARD */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-8 -left-8 bg-white/20 backdrop-blur-2xl border border-white/30 p-6 rounded-[2rem] shadow-2xl max-w-xs"
        >

          <p className="uppercase tracking-[0.2em] text-xs text-white/70 mb-3">
            Handmade Luxury
          </p>

          <h3 className="text-2xl text-white font-light mb-3">
            Elegant Crochet Art
          </h3>

          <p className="text-white/80 leading-relaxed text-sm">
            Learn premium crochet techniques and create beautiful handmade
            pieces inspired by boutique artistry.
          </p>

        </motion.div>

      </motion.div>

    </div>

  </motion.div>

</section>
{/* LOCATION SECTION */}
<section className="px-6 lg:px-20 py-24 relative overflow-hidden">

  {/* BACKGROUND GLOW */}
  <div className="absolute top-10 left-10 w-72 h-72 bg-[#D16BA5]/10 rounded-full blur-[120px]"></div>

  <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#A88BEB]/10 rounded-full blur-[140px]"></div>

  <div className="text-center max-w-3xl mx-auto mb-20 relative z-10">

    <p className="uppercase tracking-[0.25em] text-sm text-[#D16BA5] mb-4">
      Visit The Studio
    </p>

    <h2 className="text-5xl md:text-7xl font-light leading-tight mb-6">
      Experience creativity
      <span className="block italic text-[#A88BEB]">
        in person
      </span>
    </h2>

    <p className="text-lg text-[#6B5673] leading-relaxed">
      Step into our calming crochet studio designed for creativity,
      mindfulness, and beautiful handmade artistry.
    </p>

  </div>

  {/* GRID */}
  <div className="grid lg:grid-cols-2 gap-10 items-center relative z-10">

    {/* LEFT INFO */}
    <div className="space-y-6">

      {/* ADDRESS CARD */}
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white/60 backdrop-blur-2xl border border-white/40 rounded-[2.5rem] p-8 shadow-2xl"
      >

        <p className="uppercase tracking-[0.2em] text-sm text-[#D16BA5] mb-4">
          Studio Address
        </p>

        <h3 className="text-3xl font-light mb-4">
          Thread & Knot Studio
        </h3>

        <p className="text-[#6B5673] leading-relaxed text-lg">
          24 Lavender Street,
          <br />
          Art District,
          <br />
          Mumbai, India
        </p>

      </motion.div>

      {/* HOURS */}
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white/60 backdrop-blur-2xl border border-white/40 rounded-[2.5rem] p-8 shadow-2xl"
      >

        <p className="uppercase tracking-[0.2em] text-sm text-[#D16BA5] mb-4">
          Opening Hours
        </p>

        <div className="space-y-4 text-lg text-[#6B5673]">

          <div className="flex justify-between">
            <span>Monday - Friday</span>
            <span>10 AM - 7 PM</span>
          </div>

          <div className="flex justify-between">
            <span>Saturday</span>
            <span>11 AM - 6 PM</span>
          </div>

          <div className="flex justify-between">
            <span>Sunday</span>
            <span>Closed</span>
          </div>

        </div>

      </motion.div>

      {/* CONTACT */}
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-gradient-to-br from-[#D16BA5]/80 via-[#A88BEB]/70 to-[#FFE08A]/70 rounded-[2.5rem] p-8 shadow-2xl text-white"
      >

        <p className="uppercase tracking-[0.2em] text-sm text-white/80 mb-4">
          Contact
        </p>

        <div className="space-y-3 text-lg">

          <p>hello@threadandknot.com</p>
          <p>+91 98765 43210</p>
          <p>@threadandknotstudio</p>

        </div>

      </motion.div>

    </div>

    {/* MAP */}
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative"
    >

      <div className="overflow-hidden rounded-[3rem] shadow-2xl border border-white/40 bg-white/40 backdrop-blur-xl p-4">

        <iframe
          title="Studio Location"
          src="https://www.google.com/maps?q=Mumbai&output=embed"
          className="w-full h-[700px] rounded-[2rem]"
          loading="lazy"
        ></iframe>

      </div>

      {/* FLOATING CARD */}
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-8 -left-8 bg-white/70 backdrop-blur-2xl border border-white/40 p-6 rounded-[2rem] shadow-2xl max-w-xs"
      >

        <p className="uppercase tracking-[0.2em] text-xs text-[#D16BA5] mb-3">
          Creative Space
        </p>

        <h3 className="text-2xl font-light mb-3">
          Cozy Boutique Studio
        </h3>

        <p className="text-[#6B5673] leading-relaxed text-sm">
          A calming artistic environment where creativity,
          crochet, and handmade luxury come together beautifully.
        </p>

      </motion.div>

    </motion.div>

  </div>

</section>

      {/* FOOTER */}
      <footer className="px-6 lg:px-20 py-12 border-t border-[#F0E5FF] relative z-10">

        <div className="grid md:grid-cols-3 gap-12">

          <div>

            <h2 className="text-3xl font-light mb-6">
              Thread & Knot
            </h2>

            <p className="text-[#6B5673] leading-relaxed">
              Premium crochet workshops and handmade artistry inspired by
              softness, creativity, and boutique aesthetics.
            </p>

          </div>

          <div>

            <h3 className="text-xl mb-6">
              Explore
            </h3>

            <div className="space-y-4 text-[#6B5673]">

              <p>Workshops</p>
              <p>Gallery</p>
              <p>Testimonials</p>
              <p>Contact</p>

            </div>

          </div>

          <div>

            <h3 className="text-xl mb-6">
              Connect
            </h3>

            <div className="space-y-4 text-[#6B5673]">

              <p>hello@threadandknot.com</p>
              <p>+91 98765 43210</p>
              <p>Instagram</p>
              <p>Pinterest</p>

            </div>

          </div>

        </div>

        <div className="border-t border-[#F0E5FF] mt-12 pt-8 text-center text-[#7A5EA8]">
          © 2026 Thread & Knot Studio. All rights reserved.
        </div>

      </footer>

    </div>
  );
}