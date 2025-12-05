export default function Modal({ setModalState }) {
    return (
        <div className="fixed inset-0 bg-black opacity-50 backdrop-blur-xs flex justify-center items-center py-22">
            <div className="border-2 h-full bg-white rounded-2xl p-3 w-lg m-2">
                <div className="flex justify-between">
                    <input type="text" className="bg-white font-semibold text-2xl focus:outline-none text-black placeholder:text-gray-900 caret-black caret" placeholder="Title" />
                    <button onClick={() => setModalState(false)} className="cursor-pointer hover:text-xl duration-500"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <textarea className="w-full h-10/12 focus:outline-none mt-3 text-black placeholder:text-gray-700" name="" id="" placeholder="Take a Note..."></textarea>
                <div className="mt-2 flex justify-end">
                    <button className="border-2 px-2 py-1 rounded-xl cursor-pointer hover:bg-black hover:text-white duration-300">Save</button>
                </div>
            </div>
        </div>
    )
}