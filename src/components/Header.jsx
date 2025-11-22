
const Header = ({name} ) => {
    return (
        <>
        <div className="grid grid-cols-2 bg-black text-center p-4 shadow-black shadow-lg">
            <div className="pl-5 flex gap-60 text-white">
                <h1 className="text-lg text-blue-500 font-bold">{name}</h1>
                <h1 className="text-lg font-bold">Bachelor of Science in Information Technology</h1>
            </div>

            <div className="absolute flex gap-5 right-15">

                <a className="rounded-lg bg-blue-500 p-1.5 hover:bg-blue-950 hover:text-white" href=""><h1>About Me</h1></a>
                <a className="rounded-lg bg-blue-500 p-1.5 hover:bg-blue-950 hover:text-white" href=""><h1>Contact Me</h1></a>
                

            </div>
        </div>
        
            
        </>
    );
}

export default Header;
