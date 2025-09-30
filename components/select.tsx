import React, { useState } from 'react';

type Props = {
    onChangeOption: (value: number) => void
    options: {
        label: string;
        value: number;
    }[]
    placeholder: string
}

export function SelectOptions({ onChangeOption, options, placeholder }: Props) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);

    const toggleDropdown = () => setIsOpen(!isOpen);
    
    const selectOption = (value: number) => {
        setSelectedOption(value);
        onChangeOption(value);
        setIsOpen(false);
    };

    const getSelectedLabel = () => {
        if (selectedOption === null) return placeholder;
        const option = options.find(opt => opt.value === selectedOption);
        return option ? option.label : placeholder;
    };

    return (
        <div className="relative">
            <button
                onClick={toggleDropdown}
                className="w-full border border-gray-300 px-4 py-2 rounded text-left bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
                <span className={`${selectedOption !== null ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                    {getSelectedLabel()}
                </span>
                <span className="float-right">
                    {isOpen ? '▲' : '▼'}
                </span>
            </button>
            
            {isOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded shadow-lg max-h-60 overflow-auto">
                    {options.map((option) => (
                        <button
                            key={option.value}
                            onClick={() => selectOption(option.value)}
                            className="w-full text-left px-4 py-2 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none border-b border-gray-200 last:border-b-0"
                        >
                            <span className="text-gray-900">{option.label}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};