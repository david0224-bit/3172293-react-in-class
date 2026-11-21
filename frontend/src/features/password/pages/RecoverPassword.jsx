import restaurantBg from "@/assets/images/restaurant.jpg";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RecoverPassword = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
        alert("Ingresa tu correo electrónico");
        return;
    }

    alert("Enlace de recuperación enviado correctamente");
    navigate("/verify-code");
};

    return (
        <div
            className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-4"
            style={{
                backgroundImage: `url(${restaurantBg})`,
            }}
        >
            <div className="absolute inset-0 bg-overlay/50"></div>

            <div className="relative w-full max-w-md rounded-2xl border border-accent bg-panel/90 p-8 shadow-2xl">
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-text-primary">
                        Recuperar Contraseña
                    </h1>

                    <p className="mt-2 text-sm text-text-secondary">
                        Ingresa tu correo registrado para recibir el enlace de
                        recuperación
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-text-primary"
                        >
                            Correo electrónico
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Ingresa tu correo"
                            className="h-14 w-full rounded-extra-small border border-border bg-field px-4 text-body text-text-primary outline-none focus:border-focus-border focus:ring-2 focus:ring-focus-ring"
                        />
                    </div>

                    <button
                        type="submit"
                        className="relative touch-target h-10 w-full rounded-full bg-secondary px-6 text-sm font-medium text-on-secondary transition hover:bg-secondary-hover"
                    >
                        Enviar enlace de recuperación
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/auth")}
                        className="relative touch-target h-10 w-full rounded-full px-3 text-sm font-medium text-text-primary hover:text-accent"
                    >
                        Volver al inicio de sesión
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RecoverPassword;