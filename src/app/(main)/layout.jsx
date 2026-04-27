import BreakingNews from '@/Components/BreakingNews';
import Header from '@/Components/Shared/Header';
import Navbar from '@/Components/Shared/Navbar';


const layout = ({children}) => {
    return (
        <div>
            <Header></Header>
           <BreakingNews></BreakingNews> 
           <Navbar></Navbar>
           {children}
           
        </div>
    );
};

export default layout;