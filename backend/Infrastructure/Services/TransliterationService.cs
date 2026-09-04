using System.Text;
using Core.Interfaces;

namespace Infrastructure.Services;

public class TransliterationService : ITransliterationService
{
    private static readonly Dictionary<char, string> CyrillicToLatin = new()
    {
        {'а', "a"}, {'б', "b"}, {'в', "v"}, {'г', "g"}, {'д', "d"},
        {'е', "e"}, {'ё', "e"}, {'ж', "zh"}, {'з', "z"}, {'и', "i"},
        {'й', "y"}, {'к', "k"}, {'л', "l"}, {'м', "m"}, {'н', "n"},
        {'о', "o"}, {'п', "p"}, {'р', "r"}, {'с', "s"}, {'т', "t"},
        {'у', "u"}, {'ф', "f"}, {'х', "kh"}, {'ц', "ts"}, {'ч', "ch"},
        {'ш', "sh"}, {'щ', "sch"}, {'ъ', ""}, {'ы', "y"}, {'ь', ""},
        {'э', "e"}, {'ю', "yu"}, {'я', "ya"}, {' ', "-"}, {'_', "-"}
    };

    public string Transliterate(string text)
    {
        if (string.IsNullOrWhiteSpace(text))
            return string.Empty;

        var result = new StringBuilder();
        var chars = text.ToLower().Trim().Where(ch => char.IsLetterOrDigit(ch) || ch == '-');
        
        foreach (var ch in chars)
        {
            result.Append(CyrillicToLatin.TryGetValue(ch, out var value) ? value : ch.ToString());
        }

        return result.ToString()
            .Replace("--", "-")
            .Trim('-');
    }
}