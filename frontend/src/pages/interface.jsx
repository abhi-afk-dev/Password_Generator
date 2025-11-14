import Header from "../components/header"
import Output from "../components/output"

function InterfacePage() {
    return (
        <div className="w-full items-center gap-20 flex flex-col h-screen bg-[#1A1A1A]">
            <Header />
            <div className="w-full flex sm:p-20 p-10">
                <Output />
            </div>
        </div>
    )
}
export default InterfacePage