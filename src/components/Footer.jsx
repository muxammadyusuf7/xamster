import { Menu } from "./data"

const Footer = ({ setTop_rating_modal }) => {
  return (
    <div>
      <div className="1 flex justify-between mb-[22px] text-white gap-[10px]">
        <div className="flex gap-[10px]">
          <img src="/public/zi.png" alt="" />
          <p>6500/6500</p>
        </div>
        <p>Boost</p>
      </div>
      <div className="2 w-[380px] p-[5px] h-[65px] gap-[5px] rounded-[12px] mb-8 flex  bg-[#32363CB2]">
        {Menu?.map((e, i) => {
          return (
            <div
              onClick={() => {
                if (e?.title == "Exchange") {
                  setTop_rating_modal(e => e = !e)
                }
              }}
              key={i} className="child  w-[75px] flex flex-col items-center justify-center gap-0.5 h-[55px] rounded-[8px] hover:bg-[#21242980] duration-75 cursor-pointer text">
              <img width={e.width} src={e.img} alt={e.title} />
              <p className="text-white text-[13px]">{e.title}</p>
            </div>
          )
        })
        }
      </div>
    </div>
  )
}

export default Footer
