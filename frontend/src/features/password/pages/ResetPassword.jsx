import restaurantBg from "@/assets/images/restaurant.jpg";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!password || !confirmPassword) {
            alert("Completa todos los campos");
            return;
        }

        if (password.length < 8) {
            alert("La contraseña debe tener mínimo 8 caracteres");
            return;
        }

        if (password !== confirmPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }

        alert("Contraseña restablecida correctamente");
        navigate("/auth");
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
                        Restablecer Contraseña
                    </h1>

                    <p className="mt-2 text-sm text-text-secondary">
                        Ingresa tu nueva contraseña para recuperar el acceso a
                        tu cuenta
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-medium text-text-primary"
                        >
                            Nueva contraseña
                        </label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Ingresa tu nueva contraseña"
                            className="h-14 w-full rounded-extra-small border border-border bg-field px-4 text-body text-text-primary outline-none focus:border-focus-border focus:ring-2 focus:ring-focus-ring"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="confirmPassword"
                            className="mb-2 block text-sm font-medium text-text-primary"
                        >
                            Confirmar contraseña
                        </label>

                        <input
                            id="confirmPassword"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                            placeholder="Confirma tu nueva contraseña"
                            className="h-14 w-full rounded-extra-small border border-border bg-field px-4 text-body text-text-primary outline-none focus:border-focus-border focus:ring-2 focus:ring-focus-ring"
                        />
                    </div>

                    <button
                        type="submit"
                        className="relative touch-target h-10 w-full rounded-full bg-secondary px-6 text-sm font-medium text-on-secondary transition hover:bg-secondary-hover"
                    >
                        Restablecer contraseña
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;