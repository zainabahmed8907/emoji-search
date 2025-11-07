import EmojiSearch from "./components/emoji-search/index";
import ThemePicker from "./components/theme-picker/index";
import EmojiSearchSerice from "./services/emoji.service";

const App = () => {
    const { emojis, getCategories } = EmojiSearchSerice()
    const categories = getCategories(emojis)
    console.log(categories)

    return (
        <div>
            <ThemePicker />

            <EmojiSearch />
        </div>
    )
}

export default App
