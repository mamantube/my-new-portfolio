import { useTheme } from "../hooks/useTheme";

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    
    return (
        <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className=" px-3 py-1 rounded-lg border">
            {theme === "dark" ? "🌙" : "☀️"}
        </button>
    )
}