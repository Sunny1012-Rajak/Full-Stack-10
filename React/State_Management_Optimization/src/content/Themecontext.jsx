import { useState, createContext, Children, useContext } from "react"
const Themecontext = createContext();

export const ThemeProvider = (Children) => {
    const [isDark, setIsDark] = useState(false);
    const value = { isDark, setIsDark }
    return (
        <>
            <Themecontext.Provider
                value={value}>{Children}</Themecontext.Provider>

        </>
    )
}

export const useTheme = () => useContext(Themecontext);