import React from "react";

// Minimal Markdown for chatbot replies: paragraphs, headings, bullet and numbered
// lists, **bold**, *italic*, `code` and [links](https://...). It builds React
// elements (never innerHTML), so model output cannot inject HTML or scripts.

const INLINE = /(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|_[^_\s][^_]*_|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

function renderInline(text, keyPrefix) {
    return text.split(INLINE).filter(Boolean).map((part, i) => {
        const key = `${keyPrefix}-${i}`;
        if (/^(\*\*|__)/.test(part)) return <strong key={key}>{part.slice(2, -2)}</strong>;
        if (/^`/.test(part)) return <code key={key} className="rounded bg-gray-100 dark:bg-gray-700 px-1 text-[0.9em]">{part.slice(1, -1)}</code>;
        const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link) {
            const safe = /^https?:\/\//i.test(link[2]);
            return safe
                ? <a key={key} href={link[2]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{link[1]}</a>
                : <span key={key}>{link[1]}</span>;
        }
        if (/^[*_]/.test(part)) return <em key={key}>{part.slice(1, -1)}</em>;
        return part;
    });
}

const BULLET = /^\s*(?:[-*+•])\s+(.*)$/;
const NUMBERED = /^\s*\d+[.)]\s+(.*)$/;
const HEADING = /^\s*#{1,6}\s+(.*)$/;

export function Markdown({ text = "" }) {
    const lines = text.replace(/\r\n/g, "\n").split("\n");
    const blocks = [];
    let i = 0;

    while (i < lines.length) {
        const line = lines[i];
        if (!line.trim()) { i++; continue; }

        const list = BULLET.test(line) ? BULLET : NUMBERED.test(line) ? NUMBERED : null;
        if (list) {
            const items = [];
            while (i < lines.length && (list.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length))) {
                const m = lines[i].match(list);
                if (m) items.push(m[1]);
                else items[items.length - 1] += ` ${lines[i].trim()}`; // indented continuation line
                i++;
            }
            const Tag = list === BULLET ? "ul" : "ol";
            blocks.push(
                <Tag key={blocks.length} className={`${list === BULLET ? "list-disc" : "list-decimal"} space-y-1 pl-5`}>
                    {items.map((item, j) => <li key={j}>{renderInline(item, `${blocks.length}-${j}`)}</li>)}
                </Tag>
            );
            continue;
        }

        const heading = line.match(HEADING);
        if (heading) {
            blocks.push(<p key={blocks.length} className="font-semibold">{renderInline(heading[1], `${blocks.length}`)}</p>);
            i++;
            continue;
        }

        // Paragraph: consecutive plain lines, kept as line breaks
        const para = [];
        while (i < lines.length && lines[i].trim() && !BULLET.test(lines[i]) && !NUMBERED.test(lines[i]) && !HEADING.test(lines[i])) {
            para.push(lines[i]);
            i++;
        }
        blocks.push(
            <p key={blocks.length}>
                {para.map((l, j) => (
                    <React.Fragment key={j}>
                        {j > 0 && <br />}
                        {renderInline(l, `${blocks.length}-${j}`)}
                    </React.Fragment>
                ))}
            </p>
        );
    }

    return <div className="space-y-2">{blocks}</div>;
}

export default Markdown;
