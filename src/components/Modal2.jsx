import { X } from 'lucide-react'
import { users } from './data'

const Modal2 = ({ setTop_rating_modal }) => {
    return (
        <div className='shadow-[4px_4px_10px_5px_#00000040] absolute top-[287px] w-[380px] h-[502px] rounded-[20px] pt-[35px] bg-[#2C2F35] border-[1px] border-[#8575756E]'>
            <X onClick={() => {
                setTop_rating_modal(e => e == false)
            }} className='hover:scale-[0.95] flex justify-self-end mr-[33px] mb-10' color='white' />

            <div className="flex items-center scrollbar-none overflow-y-auto h-[380px] gap-[10px] flex-col">
                {users?.map((e, i) => {
                    return (
                        <div
                            key={i}
                            className=" shrink-0 big w-[319px] pt-[13px] h-[120px] rounded-[15px] bg-[#32363C]">

                            <div className="CH1 flex gap-[27px] border-b-[1px] border-gray-500 pb-3 pl-[13px]">

                                <img style={{ width: e.width, height: e.height }} src={e?.img} alt="" />
                                <div className="">
                                    <p className='text-white mb-[5px] text-[14px]'>{e?.title}</p>
                                    <p className='text-[12px] text-gray-500'>Profit per hour <br />
                                        <span className='flex text-white items-center gap-0.5'> <img width={11} src="/public/coin.png" />{e?.per_hour}</span></p>
                                </div>
                            </div>
                            <div className="CH2 flex items-center pl-8 w-full h-[30%]">
                                <p className='text-white font-medium text-[15px]'>lvl 1</p>
                                <p className='ml-3 pl-3 h-[22px] flex items-center text-white text-[15px] gap-2 border-l-[1px] border-gray-500'><img width={15} src="/public/coin.png" alt="" />{e?.total_coin}</p>
                            </div>

                        </div>
                    )
                })}


            </div>
        </div>
    )
}

export default Modal2
