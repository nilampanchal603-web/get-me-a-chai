"use client"
import React from "react";
import Script from "next/script";

const About = () => {
  return (
    <>
      <Script src="https://cdn.lordicon.com/lordicon.js"></Script>
      <div className="min-h-screen bg-slate-950 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-14">
            <h1 className="text-5xl font-bold mb-4">
              About <span className="text-purple-400">Get Me a Chai <span className="relative top-3"><lord-icon src="https://cdn.lordicon.com/tonguyuk.json" trigger="hover" colors="primary:#ffffff,secondary:#848484,tertiary:#104891" style={{ width: "70px", height: "70px" }}></lord-icon></span></span>
            </h1>

            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Get Me a Chai is a crowdfunding platform that helps creators receive
              support from their fans and followers. Every contribution, big or
              small, motivates creators to continue doing what they love.
            </p>
          </div>

          {/* What is Get Me a Chai */}
          <div className="bg-slate-900 rounded-xl p-8 mb-10 border border-slate-700">
            <h2 className="text-3xl font-semibold mb-4 text-purple-400">
              What is Get Me a Chai?
            </h2>

            <p className="text-gray-300 leading-8">
              Get Me a Chai is a simple platform where creators can create their
              own support page and share it with their audience. Fans can support
              them by contributing an amount along with a message of appreciation.
              Every contribution helps creators continue building amazing content,
              projects, and ideas.
            </p>
          </div>

          {/* How it Works */}
          <div className="mb-12">
            <h2 className="text-3xl font-semibold text-center mb-8 text-purple-400">
              How It Works
            </h2>

            <div className="grid md:grid-cols-3 gap-6">

              <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
                 <span><lord-icon src="https://cdn.lordicon.com/hroklero.json" trigger="hover" colors="primary:#b4b4b4,secondary:#9cc2f4" style={{width:"42px",height:"42px"}}></lord-icon></span>
                <h3 className="text-xl font-bold mb-2">
                  Create Your Page
                </h3>
                <p className="text-gray-300">
                  Sign up and create your personal support page with your unique
                  username.
                </p>
              </div>

              <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
                <span> <lord-icon src="https://cdn.lordicon.com/wsbmifnf.json" trigger="hover" colors="primary:#848484,secondary:#1663c7" style={{width:"42px",height:"42px"}}></lord-icon></span>
                <h3 className="text-xl font-bold mb-2">
                  Share Your Link
                </h3>
                <p className="text-gray-300">
                  Share your page with your followers through social media,
                  YouTube, Instagram, LinkedIn, or WhatsApp.
                </p>
              </div>

              <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
                <span><lord-icon src="https://cdn.lordicon.com/tonguyuk.json" trigger="hover" colors="primary:#ffffff,secondary:#848484,tertiary:#104891" style={{width:"42px",height:"42px"}}></lord-icon></span>
                <h3 className="text-xl font-bold mb-2">
                  Receive Support
                </h3>
                <p className="text-gray-300">
                  Fans can send support with a message and payment, helping you
                  continue creating.
                </p>
              </div>

            </div>
          </div>

          {/* Mission */}
          <div className="bg-slate-900 rounded-xl p-8 mb-10 border border-slate-700">
            <h2 className="text-3xl font-semibold mb-4 text-purple-400">
              Our Mission
            </h2>

            <p className="text-gray-300 leading-8">
              We believe every creator deserves support. Whether you are a
              developer, designer, writer, musician, or content creator, your
              community should have an easy way to appreciate your work.
            </p>
          </div>

          {/* Why Choose */}
          <div className="mb-12">
            <h2 className="text-3xl font-semibold text-center mb-8 text-purple-400">
              Why Choose Get Me a Chai?
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              <div className="bg-slate-900 rounded-xl p-6 border border-slate-700">
                ✅ Secure Payments
              </div>

              <div className="bg-slate-900 rounded-xl p-6 border border-slate-700">
                ✅ Fast & Easy Support
              </div>

              <div className="bg-slate-900 rounded-xl p-6 border border-slate-700">
                ✅ Direct Connection with Fans
              </div>

              <div className="bg-slate-900 rounded-xl p-6 border border-slate-700">
                ✅ Transparent Contributions
              </div>

            </div>
          </div>

          {/* Closing */}
          <div className="text-center border-t border-slate-700 pt-10">
            <h2 className="text-3xl font-bold mb-4">
              Thank You for Supporting Creators ❤️
            </h2>

            <p className="text-gray-300 max-w-3xl mx-auto leading-8">
              Every cup of chai represents encouragement, appreciation, and
              motivation. Together, we help creators continue their journey and
              turn their ideas into reality.
            </p>
          </div>

        </div>
      </div>
    </>
  );
};

export default About;
