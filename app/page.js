import Image from "next/image";
import Script from "next/script";
import Link from "next/link";


export default function Home() {
  return (
    <>
      <Script src="https://cdn.lordicon.com/lordicon.js"></Script>
      <div className="flex justify-center flex-col items-center gap-4  text-white h-[44vh] px-5 md:px-0  text-sm md:text-base">
        <div className="font-bold md:text-5xl text-3xl ">Get Me a Chai <span className="relative top-3"><lord-icon src="https://cdn.lordicon.com/tonguyuk.json" trigger="hover" colors="primary:#ffffff,secondary:#848484,tertiary:#104891" style={{ width: "70px", height: "70px" }}></lord-icon></span></div>
        <p className="text-center md:text-left">A crowdfunding platform for creators.Get funded by your fans and followers.Start.now!</p>
        <div>
          <Link href={"/login"}>
           
           <button type="button" className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-4 py-2.5 text-center leading-5 me-2 mb-2">Start Here</button></Link>
           <Link href={"/about"}> 
          <button type="button" className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-4 py-2.5 text-center leading-5 me-2 mb-2">Read More</button></Link>
        </div>
      </div>
      <div className="bg-white h-1 opacity-10"></div>
      <div className="text-white container mx-auto pb-26 pt-12 px-10">
        <h2 className="text-3xl font-bold text-center mb-14 p-2">Your fans can buy you a Chai</h2>
        <div className="flex gap-5 justify-around ">
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <span className=" m-1"><lord-icon className="bg-slate-400 rounded-sm" src="https://cdn.lordicon.com/hroklero.json" trigger="hover" colors="primary:#1b1091,secondary:#e8b730" style={{ width: "60px", height: "50px" }}></lord-icon></span>
            <p className=" m-1 font-bold text-center">Support You</p>
            <p className=" text-center w-44 leading-6">Fans can buy you a chai to show their love and support.</p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <span className=" m-1"><lord-icon className="bg-slate-400 rounded-sm" src="https://cdn.lordicon.com/rhmhivzj.json" trigger="hover" colors="primary:#e8b730,secondary:#b26836" style={{ width: "60px", height: "50px" }}></lord-icon></span>
            <p className="m-1 font-bold text-center">Fuel Your Work</p>
            <p className="text-center w-44 leading-6"> Every chai you receive helps you create more amazing content.</p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <span className="p-1 m-1"><lord-icon className="bg-slate-400 rounded-sm"  src="https://cdn.lordicon.com/zdwrqfmb.json" trigger="hover" colors="primary:#ffc738,secondary:#ee66aa,tertiary:#ffffff,quaternary:#2ca58d" style={{ width: "60px", height: "50px" }}></lord-icon></span>
            <p className=" m-1 font-bold text-center">Be a Part of Your Journey</p>
            <p className=" text-center w-44 leading-6">Your support keeps me motivated to keep going!</p>
          </div>
        </div>
      </div>

      <div className="bg-white h-1 opacity-10 "></div>
      <div className="text-white container mx-auto pb-26 pt-12">
        <h2 className="text-3xl font-bold text-center mb-14 p-2"> Learn more about us</h2>
        <div className="flex gap-5 justify-around ">
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <span className=" m-1"><lord-icon className="bg-slate-400 rounded-sm" src="https://cdn.lordicon.com/yaxbmvvh.json" trigger="hover" colors="primary:#1b1091,secondary:#e8b730" style={{ width: "60px", height: "50px" }}></lord-icon></span>
            <p className=" m-1 font-bold text-center">Secure & Safe</p>
            <p className=" text-center w-44 leading-6">Your support is safe with us.We use secure payment.</p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <span className=" m-1"><lord-icon className="bg-slate-400 rounded-sm" src="https://cdn.lordicon.com/xxdqfhbi.json" trigger="hover" colors="primary:#e8b730,secondary:#b26836" style={{ width: "60px", height: "50px" }}></lord-icon></span>
            <p className="m-1 font-bold text-center">Creator First</p>
            <p className="text-center w-44 leading-6">We believe in creators.You support goes directly to them.</p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <span className=" m-1"><lord-icon className="bg-slate-400 rounded-sm" src="https://cdn.lordicon.com/abhwievu.json" trigger="hover" colors="primary:#c7166f,secondary:#e8b730,tertiary:#1b1091,quaternary:#b4b4b4" style={{ width: "60px", height: "50px" }}></lord-icon></span>
            <p className=" m-1 font-bold text-center">Transparent</p>
            <p className=" text-center w-44 leading-6">Clear transaction and honest support.Always.</p>
          </div>
        </div>
      </div>
    </>

  );
}
