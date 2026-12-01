import { Link } from "react-router-dom";

export function Navbar(){
    return (
        <>
        <div className="flex justify-between bg-gray-700 text-white p-4 items-center">
              <Link to = '/'>עמוד הבית</Link>
        <Link to ="/favorite">המועדפיםםם</Link>

        </div>
      
        </>
    
    )

}