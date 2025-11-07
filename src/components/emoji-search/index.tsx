import { useEffect, useState } from "react";
import EmojiSearchSerice from "../../services/emoji.service";
import type { Emoji } from "../../models/emoji.model";
import "./index.css"

const EmojiSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const { emojis, getCategories } = EmojiSearchSerice();
  const categories = getCategories(emojis);
  const [clipBoardNotification, setClipBoardNotification] = useState<string | null>(null);
  const [filteredEmojis, setFilteredEmojis] = useState<Emoji[]>(emojis);

  const getFilteredEmojis = () => {
    const filtered = emojis.filter((emoji) => {
      const isSearchMatch = emoji.name.toLowerCase().includes(searchQuery.toLowerCase());
      const isCategoryMatch = selectedCategory ? emoji.category === selectedCategory : true;
      return isSearchMatch && isCategoryMatch;
    });
    setFilteredEmojis(filtered);
  };

  const onCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  useEffect(() => {
    getFilteredEmojis();
  }, [searchQuery, selectedCategory, emojis]);

  const copyToClipBoard = (emoji: string) => {
    navigator.clipboard.writeText(emoji);
    setClipBoardNotification(`Copied to clipboard ${emoji}`);
    setTimeout(() => setClipBoardNotification(null), 2000);
  };

  return (
    <div className="emoji-search">
      <input
        type="text"
        placeholder="Search"
        value={searchQuery}
        onChange={onInputChange}
      />

      <select value={selectedCategory} onChange={onCategoryChange}>
        <option value="">All</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <div className="emoji-list">
        {filteredEmojis.map((emoji) => (
          <div key={Math.random()*1000000} className="emoji-item" onClick={() => copyToClipBoard(emoji.symbol)}>
            <span className="emoji-symbol">{emoji.symbol}</span>
            <span className="emoji-name">{emoji.name}</span>
          </div>
        ))}
      </div>

      {clipBoardNotification && <div className="notification">{clipBoardNotification}</div>}
    </div>
  );
};

export default EmojiSearch;
