<?php

namespace App\Support;

/**
 * Loads the JSON translation file (lang/{locale}.json) that is shared with React.
 */
final class Translations
{
    /**
     * @return array<string, string>
     */
    public static function forLocale(string $locale): array
    {
        return self::load(lang_path($locale.'.json'));
    }

    /**
     * @return array<string, string>
     */
    public static function load(string $path): array
    {
        if (! is_file($path)) {
            return [];
        }

        $decoded = json_decode((string) file_get_contents($path), true);

        return is_array($decoded) ? $decoded : [];
    }
}
