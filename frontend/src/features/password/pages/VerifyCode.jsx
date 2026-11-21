import restaurantBg from "@/assets/images/restaurant.jpg";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/shared";

const VerifyCode = () => {
    const navigate = useNavigate();

    const [code, setCode] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!code.trim()) {
            alert("Ingresa el código de verificación");
            return;
        }

        if (code !== "123456") {
            alert("El código ingresado es incorrecto");
            return;
        }

        alert("Código verificado correctamente");
        navigate("/reset-password");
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

                <Button
                    variant="back"
                    size="back"
                    type="button"
                    onClick={() => navigate(-1)}
                >
                    <span>←</span> Atrás
                </Button>

                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-text-primary">
                        Verificar Código
                    </h1>

                    <p className="mt-2 text-sm text-text-secondary">
                        Ingresa el código que enviamos a tu correo
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="code"
                            className="mb-2 block text-sm font-medium text-text-primary"
                        >
                            Código de verificación
                        </label>

                        <input
                            id="code"
                            type="text"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            placeholder="123456"
                            maxLength={6}
                            className="h-14 w-full rounded-extra-small border border-border bg-field px-4 text-body text-text-primary outline-none focus:border-focus-border focus:ring-2 focus:ring-focus-ring"
                        />
                    </div>

                    <button
                        type="submit"
                        className="relative touch-target h-10 w-full rounded-full bg-secondary px-6 text-sm font-medium text-on-secondary transition hover:bg-secondary-hover"
                    >
                        Verificar
                    </button>
                </form>
            </div>
        </div>
    );
};

export default VerifyCode;



