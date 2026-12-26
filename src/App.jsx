
import Province from './component/Province/Province'
import { FaSearch } from "react-icons/fa";
import Footer from './component/Footer/Footer'
import { useEffect, useState } from 'react';
import Cities from './component/Province/ProvinceData'
import swal from "sweetalert";
import './App.css'
import Loading from './component/Loader/Loading';

function App() {

  const [searchValue, setSearchValue] = useState('')
  const [isCardOpen, setIsCardOpen] = useState(false)
  const [selectedCity, setSelectedCity] = useState(null)
  const [status, setStatus] = useState(navigator.onLine)
  const [wrangInput, setWrongInput] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState('false')

  useEffect(() => {
    const handleLoad = () => {
      setIsLoaded(true);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);

      return () => {
        window.removeEventListener("load", handleLoad);
      };
    }
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      setStatus(true)
    }
    const handleOffline = () => {
      setStatus(false)
      setIsCardOpen(false)
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {

      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  const searchHandler = (e) => {
    e.preventDefault()
    const foundData = Cities.find(province => province.name === searchValue || province.nameEn === searchValue);

    if (!status) {
      swal("شما آفلاین هستید !", "شما به انترنت وصل نیستید لطفا اتصال خود را برسی کنید", "error", { button: "تایید" })
      setSearchValue('')
      return
    }

    if (foundData) {
      setSelectedCity(foundData)
      setSearchValue('')
      setWrongInput(false)
      setIsCardOpen(true)
    } else {
      setWrongInput(true)
      setIsCardOpen(false)
    }
  }

  function removeProvinceCard() {
    setIsCardOpen(false)
  }


  return (
    <>
      {!isLoaded ? (<Loading />) : (
        <div className="h-screen">
          {console.log('video loaded',isVideoLoaded) }
          <div className="flex flex-col justify-center items-center h-[105vh] gap-y-5 mx-3">
            <form action="#" className="flex justify-center backdrop-blur-md bg-black/3 rounded-2xl overflow-hidden w-[100%] md:w-[45%] h-15">
              <input type="text" className='h-inherit w-[90%] px-4 text-2xl text-white focus:outline-gray-400 border-1 border-gray-400 rounded-r-2xl' placeholder='نام ولایت خود را تایپ کنید...'
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value.toLowerCase())}
                onKeyUp={(e) => {
                  if (e.key == 'enter') {
                    searchHandler()
                  }
                  if (searchValue == '') {
                    setWrongInput(false)
                  }
                }}
              />
              <button type='submit' className='w-[20%] bg-green-500 hover:bg-green-700 transition text-white text-3xl cursor-pointer flex items-center justify-center'
                onClick={(e) => searchHandler(e)}
              ><FaSearch /></button>
            </form>
            <p>{wrangInput && <span className='text-green-400 text-xl'>لطفا ورودی را چک کرده دوباره کوشش نمایید</span>}</p>
            {isCardOpen && <Province {...selectedCity} onClose={removeProvinceCard} />}
          </div>
          <Footer />
          {/* <video preload='none' className='fixed inset-0 brightness-75 z-[-10] w-full h-screen object-cover' id="background-video" src="/public/video/view.mp4" autoPlay loop muted ></video> */}
          <video className='fixed inset-0 brightness-75 z-[-10] w-full h-screen object-cover' id="background-video" autoPlay muted loop playsInline preload="auto"
          onCanPlay={() =>{
             setIsVideoLoaded(true)
             console.log('video is ready')
          }}
          >
            <source
              src="/public/video/view.webm"
              type="video/webm"
            />
          </video>
        </div>
      )
      }
    </>
  )
}

export default App
