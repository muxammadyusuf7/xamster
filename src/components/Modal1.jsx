import { Torus, X } from "lucide-react"
import { useState } from "react"

const Modal1 = ({ setearn_modal, add_coin, setadd_coin,
  setneed_coin, need_coin, Totalcoin1, setTotalcoin, lvl_id,
  setlvl_id, opener1, setopener1, opener2, setopener2
}) => {

  function Modal1_click1() {
    if (need_coin == 50 && Totalcoin1 >= need_coin) {
      setneed_coin(e => e += 50)
      setTotalcoin(e => e -= need_coin)
      setopener1(e => e == false)
    }
    if (add_coin == 1 && Totalcoin1 >= need_coin) {
      setadd_coin(e => e + 1)
    }
  }

  function Modal1_click2() {
    if (need_coin >= 100 && need_coin < 101 && Totalcoin1 >= need_coin) {
      setneed_coin(e => e += 450)
      setTotalcoin(e => e -= need_coin)
      setopener2(e => e == !e)

      if (add_coin <= 10 && add_coin >= 2 && Totalcoin1 >= need_coin) {
        setadd_coin(e => e += 2)
      }
    }
  }

  function Modal1_clicks() {

    if (need_coin >= 550 && need_coin < 2000 && Totalcoin1 >= need_coin) {
      setneed_coin(e => e += 450)
      setlvl_id(e => e += 1)
      setTotalcoin(e => e -= need_coin)

    }
    else if (need_coin >= 2000 && Totalcoin1 >= need_coin) {

      setneed_coin(e => Math.round(e * 1.5))
      setTotalcoin(e => e -= need_coin)
      setlvl_id(e => e += 1)
    }

    if (add_coin >= 4 && add_coin < 10 && Totalcoin1 >= need_coin) {
      setadd_coin(e => e + 2)

    }
    else if (add_coin >= 10 && Totalcoin1 >= need_coin) {
      setadd_coin(e => Math.round(e * 1.07))
    }
  }
  return (
    <div className="absolute z-10  top-[188px] px-5 pb-5 pt-[22px] rounded-[20px] border-[1px] border-[#8575756E]  bg-[#2C2F35]  ">
      <X onClick={() => {
        setearn_modal(e => e == false)
      }} className="hover:scale-[0.95] flex mr-[24px] justify-self-end mb-[28px]" color="white" />
      <div className="flex flex-col gap-4 justify-center">

        {opener1 == true && (
          <div
            onClick={Modal1_click1}
            className=" cursor-pointer hover:bg-[#3c3f45] gap-[45px] py-4 flex pl-2 pr-2 items-center  h-[27px] rounded-[15px] bg-[#32363C]">
            <p className="flex text-white font-medium">lvl<span className="mr-3 ml-0.5">1</span> <span className="flex gap-1 border-l-[1px] border-gray-500 pl-[12px] items-center">+<span>{add_coin}</span> <img width={15} src="/public/coin.png" alt="" /></span></p>
            <p className="flex gap-1 items-center text-white"><span >-{need_coin}</span><img width={15} src="/public/coin.png" alt="" /></p>
          </div>
        )}

        {opener2 == true &&

          <div
            onClick={Modal1_click2}
            className=" cursor-pointer hover:bg-[#3c3f45] gap-[45px] py-4 flex pl-2 pr-2 items-center  h-[27px] rounded-[15px] bg-[#32363C]">
            <p className="flex text-white font-medium">lvl<span className="mr-3 ml-0.5">2</span> <span className="flex gap-1 border-l-[1px] border-gray-500 pl-[12px] items-center">+<span>{add_coin}</span> <img width={15} src="/public/coin.png" alt="" /></span></p>
            <p className="flex gap-1 items-center text-white"><span >-{need_coin}</span><img width={15} src="/public/coin.png" alt="" /></p>
          </div>
        }

        <div
          onClick={Modal1_clicks}
          className=" cursor-pointer hover:bg-[#3c3f45] gap-[45px] py-4 flex pl-2 pr-2 items-center  h-[27px] rounded-[15px] bg-[#32363C]">
          <p className="flex text-white font-medium">lvl<span className="mr-3 ml-0.5">{lvl_id}</span> <span className="flex gap-1 border-l-[1px] border-gray-500 pl-[12px] items-center">+<span>{add_coin}</span> <img width={15} src="/public/coin.png" alt="" /></span></p>
          <p className="flex gap-1 items-center text-white"><span >-{need_coin}</span><img width={15} src="/public/coin.png" alt="" /></p>
        </div>

      </div>
    </div>
  )
}

export default Modal1