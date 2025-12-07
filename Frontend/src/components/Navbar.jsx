import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
export default function Navbar({ setModalState }) {
    return (
        <div className="border-b border-gray-400 w-full flex p-2 gap-2 justify-between">
            <div className="ml-3">
                <p className="text-3xl"><i className="fa-solid fa-book-open"></i>Notes</p>
            </div>
            <div className="mr-3 flex gap-2">
                <button onClick={() => setModalState(true)} className="border-2 px-2 py-1 rounded-xl cursor-pointer hover:bg-amber-300 hover:border-none hover:text-white"><i className="fa-solid fa-plus"></i></button>
                {/* <button className="border-2 px-2 py-1 rounded-xl cursor-pointer hover:bg-black hover:text-white duration-300">
                    Log in
                </button> */}
                <SignedOut>
                    <SignInButton />
                </SignedOut>
                <SignedIn>
                    <UserButton />
                </SignedIn>
            </div>
        </div>
    )
}