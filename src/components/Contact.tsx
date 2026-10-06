"use client";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="py-20">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          viewport={{
            once: true,
          }}
          className="text-center mb-16"
        >
          {" "}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-md border border-white/15 bg-white/[0.03] text-zinc-300 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <span className="text-zinc-600">[</span>
            Let&apos;s Connect
            <span className="text-zinc-600">]</span>
          </span>{" "}
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-300 mb-4">
            {" "}
            Get in Touch{" "}
          </h2>{" "}
          <p className="text-zinc-400 mb-8">
            {" "}
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.{" "}
          </p>{" "}
          <p className="text-zinc-400">
            {" "}
            Let&apos;s connect and explore how we can work together to bring
            your ideas to life.{" "}
          </p>{" "}
        </motion.div>{" "}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {" "}
          <motion.div
            initial={{
              opacity: 0,
              x: -20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            viewport={{
              once: true,
            }}
          >
            {" "}
            <div className="liquid-glass rounded-2xl p-8 h-full">
              {" "}
              <h3 className="text-2xl font-bold text-zinc-300 mb-6">
                {" "}
                Contact Information{" "}
              </h3>{" "}
              <div className="space-y-6">
                {" "}
                <div className="flex items-center space-x-4 group">
                  {" "}
                  <div className="p-3 bg-zinc-800 text-zinc-400 rounded-lg group-hover:scale-110 group-hover:bg-white/10 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all duration-300">
                    {" "}
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {" "}
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />{" "}
                    </svg>{" "}
                  </div>{" "}
                  <a
                    href="mailto:vipulpawar81077@gmail.com"
                    className="text-zinc-400 hover:text-zinc-200 transition-colors"
                  >
                    {" "}
                    vipulpawar81077@gmail.com{" "}
                  </a>{" "}
                </div>{" "}
                <div className="flex items-center space-x-4 group">
                  {" "}
                  <div className="p-3 bg-zinc-800 text-zinc-400 rounded-lg group-hover:scale-110 group-hover:bg-white/10 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all duration-300">
                    {" "}
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {" "}
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />{" "}
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />{" "}
                    </svg>{" "}
                  </div>{" "}
                  <span className="text-zinc-400">
                    {" "}
                    Bengaluru, Karnataka, India{" "}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </motion.div>{" "}
          <motion.div
            initial={{
              opacity: 0,
              x: 20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            viewport={{
              once: true,
            }}
          >
            {" "}
            <div className="liquid-glass rounded-2xl p-8 h-full flex flex-col justify-center">
              {" "}
              <h4 className="text-2xl font-bold text-zinc-300 mb-8 text-center">
                {" "}
                Connect with me{" "}
              </h4>{" "}
              <div className="flex justify-center space-x-8">
                {" "}
                <a
                  href="https://gitlab.com/vipul-group9102140"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitLab"
                  className="p-4 bg-white/5 border border-white/10 text-zinc-400 rounded-lg hover:bg-zinc-100 hover:text-black hover:border-white transition-all transform hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                  {" "}
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {" "}
                    <path d="m23.6004 9.5927-.0337-.0862L20.3.9814a.851.851 0 0 0-.3362-.405.8748.8748 0 0 0-.9997.0539.8748.8748 0 0 0-.29.4399l-2.2055 6.748H7.5375l-2.2057-6.748a.8573.8573 0 0 0-.29-.4412.8748.8748 0 0 0-.9997-.0537.8585.8585 0 0 0-.3362.4049L.4332 9.5015l-.0325.0862a6.0657 6.0657 0 0 0 2.0119 7.0105l.0113.0087.03.0213 4.976 3.7264 2.462 1.8633 1.4995 1.1321a1.0085 1.0085 0 0 0 1.2197 0l1.4995-1.1321 2.4619-1.8633 5.006-3.7489.0125-.01a6.0682 6.0682 0 0 0 2.0094-7.003z" />{" "}
                  </svg>{" "}
                </a>{" "}
                <a
                  href="https://www.linkedin.com/in/vipul-pawar-1104vip/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-white/5 border border-white/10 text-zinc-400 rounded-lg hover:bg-zinc-100 hover:text-black hover:border-white transition-all transform hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                  {" "}
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {" "}
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />{" "}
                  </svg>{" "}
                </a>{" "}
                <a
                  href="https://x.com/vipulpawar1104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-white/5 border border-white/10 text-zinc-400 rounded-lg hover:bg-zinc-800 hover:text-white hover:border-white/30 transition-all transform hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                >
                  {" "}
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {" "}
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />{" "}
                  </svg>{" "}
                </a>{" "}
                <a
                  href="https://leetcode.com/u/vipulpawar1104/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="p-4 bg-white/5 border border-white/10 text-zinc-400 rounded-lg hover:bg-zinc-100 hover:text-black hover:border-white transition-all transform hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                  <span className="w-8 h-8 flex items-center justify-center text-base font-black tracking-tight">
                    LC
                  </span>
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </motion.div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
};

export default Contact;
