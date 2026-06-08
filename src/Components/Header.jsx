export default function Header() {
    return (
        <header id="Header" className="py-10 flex justify-center items-center flex-col">
            <h1 className="text-3xl lg:text-4xl px-4 lg:px-10 block text-center w-11/12 lg:w-1/3 leading-14">
                با هم مسئله را می‌فهمیم،بعد چیزی می‌سازیم که کار کند.
            </h1>
         <p className="py-2 w-1/2 lg:w-1/4 text-right">ما در چَکاد، خدماتِ طــــراحی وبـــسایت، اپلیکیشن و هویت برند، ارائه میدهیم.</p>
            <button className="text-md py-4 px-7 lg:px-10 rounded-xl bg-blue-600 text-white text-center my-10 cursor-pointer hover:bg-blue-800">مشاهده نمونه کار ها</button>
        </header>
    )
}


