
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import './App.css'
import {Navbar} from "./components/Navbar.jsx"
import HomePage from "./pages/HomePage.jsx"
import ModifierListe from "./pages/modifierListe.jsx";

function App() {
    const router = createBrowserRouter([
        {
            path: "",
            element: <Root />,
            children: [
                { path: "", element: <HomePage /> },
                { path: "modifierListe", element: <ModifierListe /> },
            ],
        },
    ]);

    function Root() {
        return (
            <>
                <Navbar />
                <div className="app-container">
                    <Outlet />
                </div>
            </>
        );
    }

    return <RouterProvider router={router} />;
}

export default App;
