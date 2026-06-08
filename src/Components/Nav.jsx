import { MdOutlinePhone } from "react-icons/md";
export default function Nav() {
    const mobailPhone = "۰۹۱۲۶۱۶۲۹۵۶";

    return (
        <>
            <nav id="Navigation" className="w-full">
                <div className="w-full lg:w-11/12 container mx-auto my-5">
                    <ul id="Menu-Desktop" className="hidden lg:flex justify-center items-center w-full lg:w-8/12 py-7 mx-auto rounded-2xl  glass">
                        <li id="Item-Link" className="mx-14">نمونه کارها</li>
                        <li id="Item-Link" className="mx-14">
                            <img src="../public/Img/2.png" alt="" />
                        </li>
                        <li id="Item-Link" className="mx-14 flex justify-center items-center cursor-pointer">
                            <a href="tel:+989126162956">{mobailPhone}</a>
                            <MdOutlinePhone className="text-xl mx-2" />
                        </li>
                    </ul>
                    <ul id="Menu-Mobail" className="flex justify-between items-center lg:hidden w-11/12 py-7 mx-auto rounded-2xl  glass">
                        <li id="Link-Item" className="mx-5 cursor-pointer">
                            <img src="../public/Img/2.png" alt="" />
                        </li>
                        <li id="Link-Item" className="flex justify-center items-center mx-5 cursor-pointer">
                            <a href="tel:+989126162956">{mobailPhone}</a>
                            <MdOutlinePhone className="text-xl mx-2" />
                        </li>
                    </ul>
                </div>
            </nav>

        </>
    )
}
