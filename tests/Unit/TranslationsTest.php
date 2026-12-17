<?php

use App\Support\Translations;

function writeTempJson(string $contents): string
{
    $path = tempnam(sys_get_temp_dir(), 'translations');
    file_put_contents($path, $contents);

    return $path;
}

it('loads translations from a json file', function () {
    $path = writeTempJson(json_encode(['Hello' => 'Hola']));

    expect(Translations::load($path))->toBe(['Hello' => 'Hola']);

    unlink($path);
});

it('returns an empty array when the file does not exist', function () {
    expect(Translations::load('/path/that/does/not/exist.json'))->toBe([]);
});

it('returns an empty array when the json is invalid', function () {
    $path = writeTempJson('{not valid json');

    expect(Translations::load($path))->toBe([]);

    unlink($path);
});
