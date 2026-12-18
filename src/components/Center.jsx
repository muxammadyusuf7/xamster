import { useState } from "react"

const Center = ({ add_coin, Totalcoin2, setTotalcoin2, setearn_modal2 }) => {


    function earnClick() {
        setTotalcoin2(e => e + add_coin)
        setearn_modal2(e => e = false)
    }
    return (
        <div className="flex items-center flex-col">
            <div className="flex items-center gap-3 text-5xl text-white font-bold"><img className="mt-1" src="/public/coin.png" />
                <span>{Totalcoin2}</span>
            </div>
            <div onClick={earnClick} className="active:scale-99 cursor-pointer mb-[62px] w-[322px] flex items-center justify-center 
            overflow-hidden h-[322px] rounded-[50%] bg-[#2B2D74] border-[#35389E] border-[18px] mt-[100px] ">
                <img className="drop-shadow-[0_0_50px_rgba(99,102,241,0.85)] " src="/public/xamster.png " /></div>
        </div>
    )
}

export default Center
