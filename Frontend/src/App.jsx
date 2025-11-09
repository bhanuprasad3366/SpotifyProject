import { useRef, useState } from 'react';
import './index.css'
import { AiOutlineSpotify } from "react-icons/ai";
import { IoHomeOutline } from "react-icons/io5";
import { IoSearch } from "react-icons/io5";
import { BiCollection } from "react-icons/bi";
import { MdOutlineDownloadForOffline } from "react-icons/md";
import { FaPlayCircle } from "react-icons/fa";

function App() {

 let inputRef=useRef() 
 const[isFocused,setIsFocused]=useState(false)
 const audioRef=useRef()
 const [isplaying,setIsplaying]=useState(false)
 const[playingsongId,setPlayingsongId]=useState()

 const songs=[{
  id:1,
  title:"Guruvaram March Okati",
  artist:"Rahul Nambiar",
  image:"songs/images/guruvaram.jfif",
  audio:"songs/audios/Guruvaram.mp3"
 },
 {
  id:2,
  title:"Yemantramo",
  artist:"Bobo Shashi",
  image:"songs/images/yemantramo.jpg",
  audio:"songs/audios/yemantramo.mp3"
 },
  {
  id:3,
  title:"Nuvunteychaley",
  artist:"Anirudh Ravichander",
  image:"songs/images/nuvventechaley.jfif",
  audio:"songs/audios/nuvvuntechaley.mp3"
 },
  {
  id:4,
  title:"Khairiyat",
  artist:"Arijit Singh",
  image:"songs/images/khariyat.jfif",
  audio:"songs/audios/khariyat.m4a"
 },
  {
  id:5,
  title:"KABHI KABHI ADITI",
  artist:"Rashid Ali",
  image:"songs/images/kabhi.jfif",
  audio:"songs/audios/kabhi.m4a"
 },
  {
  id:6,
  title:"Katchi Sera",
  artist:"Sai Abhyankkar",
  image:"songs/images/katchi.jfif",
  audio:"songs/audios/katchi.mp3"
 }
 ,
 {
  id:7,
  title:"Minnalvala ",
  artist:"SID SRIRAM",
  image:"songs/images/minnalvala.jfif",
  audio:"songs/audios/Minnalvala.mp3"
 },
 {
  id:8,
  title:"Neela Nilave",
  artist:"Kapil Kapilan",
  image:"songs/images/neela.jfif",
  audio:"songs/audios/neela.mp3"
 }
] 

const handlePlay=(id)=>
{
  const audio=audioRef.current
      if(!isplaying||playingsongId!=id)
      {
      const song=songs.find(ele=>ele.id==id)
      if(playingsongId!=id)
      audio.src=song.audio
      audio.play()
      setIsplaying(true)
      setPlayingsongId(id)
      }
      else{
        audio.pause()
        setIsplaying(false)

      }
}


  return (
    <>
     <div className="bg-black min-h-screen ">
      <div className="flex p-3 gap-3 items-center">
        <div className="text-white text-3xl bg-white/20 p-4 rounded-full"><AiOutlineSpotify /></div>
        <div className="text-white text-2xl bg-white/20 p-4 rounded-full">< IoHomeOutline/></div>
        <div  className={`text-white text-2xl bg-white/20 p-4 rounded-full h-12 flex gap-3 items-center ${isFocused? 'outline-2':''}`} onClick={()=>inputRef.current.focus()} >
       <IoSearch/><input ref={inputRef} onFocus={()=>setIsFocused(true)} onBlur={()=>setIsFocused(false)} placeholder='What you want to play' className='text-sm w-[300px] outline-none' type="search" />
         <BiCollection/>
        </div>
        <div className="ml-auto text-white/70 flex gap-4 items-center">
          <div className="font-bold hover:text-white hover:scale-105">Premium</div>
          <div className="font-bold hover:text-white hover:scale-105">Support</div>
          <div className="font-bold hover:text-white hover:scale-105">Download</div>  
          <div className="font-bold hover:text-white hover:scale-105">|</div>
          <div className="font-bold hover:text-white hover:scale-105 flex items-center gap-3"><MdOutlineDownloadForOffline/>Install App</div>
          <div className="font-bold hover:text-white hover:scale-105">Signup</div>
          <div className="font-bold hover:scale-105 bg-white text-black p-3 rounded-3xl">Login</div>
        </div>
      </div>



      <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 "> 


     
      

        {
  songs.map((ele,index)=>
  {
    return <div  key={index} className="bg-gray-800 p-4 rounded-xl text-white relative">
          <img className="h-48 w-48 object-fill rounded-2xl"  src={ele.image} alt="Error" />
      <div className="font-bold text-2xl mt-2 ml-4">{ele.title}</div>
      <div className="font-thin ml-4">{ele.artist}</div>
      <div className="bg-green-400 p-4 rounded-full absolute bottom-8 right-4" onClick={()=>handlePlay(ele.id)}><FaPlayCircle /></div>
       </div>
  })
}       
       
       </div>

      <div style={{display:'flex',justifyContent:"center",margin:"20px"}}>
          <audio  ref={audioRef} controls>
        <source />
      </audio>
      </div>
      
      </div>







     
    </>
  )
}

export default App
