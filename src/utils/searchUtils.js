// Карта для транслитерации (русский -> английский)
const translitMap = {
	'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'e',
	'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm',
	'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
	'ф': 'f', 'х': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sch',
	'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya',
	'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D', 'Е': 'E', 'Ё': 'E',
	'Ж': 'Zh', 'З': 'Z', 'И': 'I', 'Й': 'Y', 'К': 'K', 'Л': 'L', 'М': 'M',
	'Н': 'N', 'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T', 'У': 'U',
	'Ф': 'F', 'Х': 'H', 'Ц': 'Ts', 'Ч': 'Ch', 'Ш': 'Sh', 'Щ': 'Sch',
	'Ъ': '', 'Ы': 'Y', 'Ь': '', 'Э': 'E', 'Ю': 'Yu', 'Я': 'Ya'
};

// Карта для преобразования раскладки
const layoutMap = {
	'q': 'й', 'w': 'ц', 'e': 'у', 'r': 'к', 't': 'е', 'y': 'н', 'u': 'г',
	'i': 'ш', 'o': 'щ', 'p': 'з', '[': 'х', ']': 'ъ', 'a': 'ф', 's': 'ы',
	'd': 'в', 'f': 'а', 'g': 'п', 'h': 'р', 'j': 'о', 'k': 'л', 'l': 'д',
	';': 'ж', "'": 'э', 'z': 'я', 'x': 'ч', 'c': 'с', 'v': 'м', 'b': 'и',
	'n': 'т', 'm': 'ь', ',': 'б', '.': 'ю', '/': '.',
	'й': 'q', 'ц': 'w', 'у': 'e', 'к': 'r', 'е': 't', 'н': 'y', 'г': 'u',
	'ш': 'i', 'щ': 'o', 'з': 'p', 'х': '[', 'ъ': ']', 'ф': 'a', 'ы': 's',
	'в': 'd', 'а': 'f', 'п': 'g', 'р': 'h', 'о': 'j', 'л': 'k', 'д': 'l',
	'ж': ';', 'э': "'", 'я': 'z', 'ч': 'x', 'с': 'c', 'м': 'v', 'и': 'b',
	'т': 'n', 'ь': 'm', 'б': ',', 'ю': '.'
};

// Транслитерация текста (русский -> латиница)
export const transliterate = (text) => {
	return text.split('').map(char => translitMap[char] || char).join('');
};

// Преобразование раскладки
export const convertLayout = (text) => {
	return text.split('').map(char => layoutMap[char] || char).join('');
};

// Проверка, содержит ли текст русские буквы
export const hasRussianChars = (text) => {
	return /[а-яА-ЯёЁ]/.test(text);
};

// Проверка, содержит ли текст английские буквы
export const hasEnglishChars = (text) => {
	return /[a-zA-Z]/.test(text);
};

// Генерация всех вариантов поискового запроса
export const generateSearchVariants = (query) => {
	const variants = new Set();
	const lowerQuery = query.toLowerCase().trim();

	if (!lowerQuery) return [''];

	// Оригинальный запрос
	variants.add(lowerQuery);

	// Транслитерация (если есть русские буквы)
	if (hasRussianChars(lowerQuery)) {
		const transliterated = transliterate(lowerQuery);
		variants.add(transliterated);

		// Добавляем варианты с частичной транслитерацией
		// Например: "двигатель" -> "dvigatel", "dvigatel'", "dvigatel"
		const withApostrophe = transliterated.replace(/['']/g, '');
		if (withApostrophe !== transliterated) {
			variants.add(withApostrophe);
		}
	}

	// Преобразование раскладки
	const converted = convertLayout(lowerQuery);
	if (converted !== lowerQuery) {
		variants.add(converted);

		// Обратное преобразование
		const reverseConverted = convertLayout(converted);
		if (reverseConverted !== converted && reverseConverted !== lowerQuery) {
			variants.add(reverseConverted);
		}
	}

	// Убираем дубликаты
	return Array.from(variants);
};

// Умный поиск по тексту
export const smartSearch = (text, query) => {
	if (!query.trim()) return true;

	const searchVariants = generateSearchVariants(query);
	const lowerText = text.toLowerCase().trim();

	// Проверяем все варианты
	return searchVariants.some(variant =>
		lowerText.includes(variant) ||
		variant.includes(lowerText) // Для частичных совпадений
	);
};

// Расширенный поиск по нескольким полям
export const smartSearchInFields = (obj, query, fields) => {
	if (!query.trim()) return true;

	const searchVariants = generateSearchVariants(query);
	const lowerQuery = query.toLowerCase().trim();

	// Проверяем каждое поле
	for (const field of fields) {
		const value = obj[field];
		if (!value) continue;

		const lowerValue = String(value).toLowerCase().trim();

		// Прямое совпадение
		if (lowerValue.includes(lowerQuery)) return true;

		// Поиск по вариантам
		for (const variant of searchVariants) {
			if (lowerValue.includes(variant) || variant.includes(lowerValue)) {
				return true;
			}
		}
	}

	return false;
};