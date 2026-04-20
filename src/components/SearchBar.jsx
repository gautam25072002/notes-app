"use client"

export default function SearchBar({value,onChange}){
    return (
        <input type="text" placeholder="Search by title..." value={value} onChange={(e) => onChange(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-blue-400"/>
    )
}