import { useEffect, useState } from "react";
import type { Emoji } from "../models/emoji.model";

const EmojiSearchSerice = () => {

    const [emojis, setEmojis] = useState<Emoji[]>([])

    const emojiSearch = async () => {
        try {
            const response = await fetch('emoji.json')
            const data = await response.json()
            setEmojis(data)
        }
        catch (error) {
            console.log(error)
        }
    }

    const getCategories = ((emojis: Emoji[]): string[] => {
        const categories = new Set(emojis.map((emoji: Emoji) => (emoji.category)))
        return [...categories]
    })

    useEffect(() => {
        emojiSearch()
    }, [])

    return {
        emojis,
        getCategories
    }

}

export default EmojiSearchSerice
