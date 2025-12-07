import { useUser } from '@clerk/clerk-react'
import axios from 'axios';
import { useState } from 'react'
export default function Modal({ setModalState, onSaved }) {

    const { user } = useUser();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSave = async (e) => {
        e.preventDefault();
        if (!user) {
            alert('You must be signed in to save a note.');
            return;
        }
        if (!title.trim()) {
            alert('Title is required');
            return;
        }
        try {
            await axios.post('http://localhost:3000/saveNote', {
                userID: user.id,
                title: title.trim(),
                description: description.trim(),
            });
            setTitle('');
            setDescription('');
            setModalState(false);
            if (onSaved) onSaved();
        } catch (error) {
            console.error('Error saving note:', error);
            alert('Failed to save note. Please try again.');
        }
    }

    return (
        <div className="fixed inset-0 bg-black opacity-50 backdrop-blur-xs flex justify-center items-center py-22">
            <div className="border-2 h-full bg-white rounded-2xl p-3 w-lg m-2">
                <form onSubmit={handleSave} className="">
                    <div className="flex justify-between">
                        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="bg-white font-semibold text-2xl focus:outline-none text-black placeholder:text-gray-900 caret-black caret" placeholder="Title" />
                        <button type='button' onClick={() => setModalState(false)} className="cursor-pointer hover:text-xl duration-500"><i className="fa-solid fa-xmark"></i></button>
                    </div>
                    <textarea className="w-full h-10/12 focus:outline-none mt-3 text-black placeholder:text-gray-700" value={description} onChange={(e) => setDescription(e.target.value)} name="" id="" placeholder="Take a Note..."></textarea>
                    <div className="mt-2 flex justify-end">
                        <button type="submit" className="border-2 px-2 py-1 rounded-xl cursor-pointer hover:bg-black hover:text-white duration-300">Save</button>
                    </div>
                </form>
            </div>
        </div>
    )
}