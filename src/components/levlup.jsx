// import { X } from "lucide-react"

// const Modal1 = ({ setearn_modal, add_coin, setadd_coin,
//   setneed_coin, need_coin, Totalcoin1, setTotalcoin
// }) => {

//   function Modal1_clicks() {
//     if (need_coin == 50 && Totalcoin1 >= need_coin) {
//       setneed_coin(e => e += 50)
//       setTotalcoin(e => e -= need_coin)
//     }
//     else if (need_coin >= 100 && need_coin < 1000 && Totalcoin1 >= need_coin) {
//       setneed_coin(e => e += 450)
//       setTotalcoin(e => e -= need_coin)


//     }
//     else if (need_coin >= 1000 && need_coin < 2000 && Totalcoin1 >= need_coin) {
//       setneed_coin(e => e += 1000)
//       setTotalcoin(e => e -= need_coin)


//     }

//     else if (need_coin >= 2000 && Totalcoin1 >= need_coin) {
//       setneed_coin(e => Math.round(e * 1.1))
//       setTotalcoin(e => e -= need_coin) 
//     }

//     if (add_coin == 1 && Totalcoin1 >= need_coin) {
//       setadd_coin(e => e + 1)
//     }
//     else if (add_coin <= 10 && add_coin >= 2 && Totalcoin1 >= need_coin) {
//       setadd_coin(e => e += 2)
//     }
//     else if (add_coin >= 10 && Totalcoin1 >= need_coin) {
//       setadd_coin(e => Math.round(e * 1.07))

//     }
//   }
//   return (
//     <div className="absolute z-10  top-[188px] px-5 pb-5 pt-[22px] rounded-[20px] border-[1px] border-[#8575756E]  bg-[#2C2F35]  ">
//       <X onClick={() => {
//         setearn_modal(e => e == false)
//       }} className="hover:scale-[0.95] flex mr-[24px] justify-self-end mb-[28px]" color="white" />
//       <div className="flex justify-center">

//         <div
//           onClick={Modal1_clicks}
//           className=" cursor-pointer hover:bg-[#3c3f45] gap-[45px] py-4 flex pl-2 pr-2 items-center  h-[27px] rounded-[15px] bg-[#32363C]">
//           <p className="flex text-white font-medium"><span className="mr-3">lvl 1</span> <span className="flex gap-1 border-l-[1px] border-gray-500 pl-[12px] items-center">+<span>{add_coin}</span> <img width={15} src="/public/coin.png" alt="" /></span></p>
//           <p className="flex gap-1 items-center text-white"><span >-{need_coin}</span><img width={15} src="/public/coin.png" alt="" /></p>
//         </div>

//       </div>
//     </div>
//   )
// }

// export default Modal1