import { Stats } from "./data"

const Nav = ({ setearn_modal, add_coin }) => {

  return (
    <div className="relative">
      <p className="text-white text-center mb-[56px] mt-10">Hamster Kombat</p>
      <div className="flex gap-[9px] w-[100%]" >
        {Stats?.map((e, i) => {
          return (

            <div onClick={() => {
              if (e.title == "Earn per tap") {
                setearn_modal(e => e = !e)
              }
            }} key={i} className="cursor-pointer w-[120px] mb-[38px] h-[55px] rounded-[10px] bg-[#32363C] flex flex-col items-center pt-2">
              <p style={{ color: e.color }} className="font-medium tracking-[.2px] text-[12px]">{e.title}</p>
              <p className="flex items-center text-white text-[13px] font-medium "><img className="mt-0.5" width={15} src={e.img} alt="" />
                {e.value}
                {e.title == "Earn per tap" && add_coin}</p>
            </div>
          )
        })
        }
      </div>
    </div>
  )
}

export default Nav
