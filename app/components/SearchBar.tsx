import { Search } from 'lucide-react'
import React from 'react'

interface SearchBarProps {
    handleChange?: (query: string) => void;
}

function SearchBar({ handleChange }: SearchBarProps) {
    return (
        <div className="flex items-center py-1 px-3 text-black w-1/2 bg-gray-100 rounded">
            <Search className="w-4 h-4 text-gray-500" />
            <input
                type="text"
                color='black'
                placeholder="Search..."
                className="flex-1 bg-transparent outline-none px-2 "
                onChange={(e) => handleChange && handleChange(e.target.value)}
            />
        </div>
    )
}

export default SearchBar