import { useRouter } from "next/navigation";
import "./Navbar.css";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";

export default function Navbar() {
    const router = useRouter();
    const [nome, setNome] = useState("");

    useEffect(() => {
        const userName = Cookies.get("userName");

        if (userName) {
            setNome(userName);
        } else {
            // Caso o cookie suma por algum motivo, volta para o login
            router.push("/");
        }
    }, [router]);

    function logout() {
        Cookies.remove("logged");
        Cookies.remove("userName");
        router.push("/");
    }

    return (
        <nav>
            <h2>Seja Bem-Vindo {nome}!</h2>
            <div className="group-links">
                <a href="/dashboard">Dashboard</a>
                <a href="/dashboard/produtos">Produtos</a>
                <button onClick={logout}>Sair do Sistema</button>
            </div>
        </nav>
    );
}

    
    
