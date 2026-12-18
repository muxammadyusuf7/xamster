import { useEffect, useState } from "react"
import "./App.css"
import Center from "./components/Center"
import Footer from "./components/Footer"
import Modal1 from "./components/Modal1"
import Nav from "./components/Nav"
import Modal2 from "./components/Modal2"

export default function App() {

  const [earn_modal, setearn_modal] = useState()
  const [Top_rating_modal, setTop_rating_modal] = useState()
  const [add_coin, setadd_coin] = useState(1)
  const [need_coin, setneed_coin] = useState(50)
  const [Totalcoin, setTotalcoin] = useState(0)
  // modal1 states
  const [lvl_id, setlvl_id] = useState(3)
  const [opener1, setopener1] = useState(true)
  const [opener2, setopener2] = useState(true)



  useEffect(() => {
    setInterval(() => {
      setTotalcoin(e => e += 500)
    }, 6000)
  }, [])

  return (

    <div className="bg-black w-full ">
      <div className="corpus w-[428px]  mx-auto rounded-[50px] text-[18px] bg-[#2C2F35] h-full flex px-[28px] flex-col">
        <Nav add_coin={add_coin} setearn_modal={setearn_modal} />
        <Center add_coin={add_coin} Totalcoin2={Totalcoin}
          setearn_modal2={setearn_modal}
          setTotalcoin2={setTotalcoin} />
        <Footer setTop_rating_modal={setTop_rating_modal} />

        {earn_modal == true &&
          <Modal1
            lvl_id={lvl_id} setlvl_id={setlvl_id}
            setTotalcoin={setTotalcoin} opener1={opener1}
            setopener1={setopener1} opener2={opener2}
            add_coin={add_coin} setadd_coin={setadd_coin}
            setneed_coin={setneed_coin} Totalcoin1={Totalcoin}
            need_coin={need_coin} setearn_modal={setearn_modal}
            setopener2={setopener2}
          />

        }

        {Top_rating_modal == true && (<div> <Modal2 setTop_rating_modal={setTop_rating_modal} /> </div>)}
      </div>
    </div>
  )
}
