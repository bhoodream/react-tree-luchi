import { useState } from "react";
import styles from "./Instruction.module.css";
import cn from "classnames";

export const Instruction = () => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <div className={styles.preview}>
      <p>
        В проекте есть ошибки разной сложности. Ваша задача - найти и исправить
        их все.
      </p>
      <p>Приложение должно работать как дерево файлов:</p>
      <ul>
        <li>При клике на папку она должна раскрываться/закрываться</li>
        <li>
          При клике на название файла или папки элемент должен подсвечиваться
        </li>
      </ul>
      <h3>Ожидаемый результат:</h3>
      <button type="button" onClick={() => setIsPreviewOpen((prev) => !prev)}>
        {isPreviewOpen ? "Скрыть" : "Показать"}
      </button>
      <img
        src="/preview.gif"
        alt="preview"
        className={cn(!isPreviewOpen && styles.hidden)}
      />
    </div>
  );
};
