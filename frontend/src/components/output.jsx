import { useState, useCallback, useEffect, useRef } from "react"

function Output() {
    const [length, setLength] = useState(8)
    const [number, setNumber] = useState(false)
    const [symbols, setSymbols] = useState(false)
    const [password, setPassword] = useState("")

    const passwordRef = useRef(null)

    const HandleLength = (event) => {
        setLength(event.target.value)
    }

    const HandleNumber = (event) => {
        setNumber((prev) => (!prev))
    }

    const HandleSymbols = (event) => {
        setSymbols((prev) => (!prev))
    }
    const passwordGenerator = useCallback(() => {
        let pass = ""
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
        if (number) str += "0123456789"
        if (symbols) str += "!@#$%^&*(){}[];'=-_+<>?:~`"

        for (let i = 1; i <= length; i++) {
            let char = Math.floor(Math.random() * str.length + 1)
            pass += str.charAt(char)
        }
        setPassword(pass)

    }, [length, number, symbols, setPassword])

    const copyPassword = useCallback(() => {
        passwordRef.current?.select()
        passwordRef.current?.setSelectionRange({length})
        window.navigator.clipboard.writeText(password)
    }, [password])

    useEffect(() => {
        passwordGenerator()
    }, [length, number, symbols, passwordGenerator])

    return (
        <div className="p-8 justify-between items-center rounded-2xl w-full bg-gray-600 flex flex-col gap-4">
            <div className="w-full justify-center flex">
                <div className="w-200 flex p-4 rounded-l-2xl text-black bg-white">
                    <input className="outline-none"
                        type="text"
                        value={password}
                        readOnly
                        ref={passwordRef}
                    />
                </div>
                <button className="px-6 py-3 justify-center flex bg-black text-white rounded-r-2xl hover:bg-gray-700 hover:text-black"
                    onClick={copyPassword}>
                    Copy
                </button>
            </div>
            <div className="w-fit text-xl text-white flex flex-wrap gap-2">
                <div className="flex flex-wrap gap-4 justify-between">
                    <input type="range" name="Length" id="" max={20} min={4} step={1} onChange={HandleLength} />
                    <h1>Length: {length}</h1>
                </div>
                <div className="flex gap-4 justify-between">
                    <input type="checkbox" name="Numbers" id="" checked={number} onChange={HandleNumber} />
                    <h1>Numbers</h1>
                </div>
                <div className="flex gap-4 justify-between">
                    <input type="checkbox" name="Symbols" id="" checked={symbols} onChange={HandleSymbols} />
                    <h1>Symbols</h1>
                </div>
            </div>
        </div>
    )
}

export default Output