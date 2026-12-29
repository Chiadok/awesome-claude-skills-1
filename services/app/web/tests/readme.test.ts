import { expect, test } from "bun:test";
import {
	about,
	addCommand,
	cell,
	home,
	rankedFrom,
	readRanked,
	readSkills,
	render,
} from "../scripts/readme";

const skill = {
	name: "tidy",
	tagline: "Tidy a file",
	description: "Tidy a file.",
	category: "Debug",
	url: "https://github.com/a/b/blob/HEAD/skills/tidy/SKILL.md",
	repo: "old/name",
	author: "a",
};

test("the repository in a skill's address wins over its repo field", () => {
	expect(home(skill)).toBe("a/b");
	expect(home({ ...skill, url: "https://example.com" })).toBe("old/name");
});

test("a line to paste never holds a second command", () => {
	expect(addCommand(skill)).toBe(
		"npx skills add a/b --skill tidy -a claude-code",
	);
	for (const name of ["x; rm -rf ~", "$(id)", "a b", "`id`", "--all", "x\ny"])
		expect(addCommand({ ...skill, name })).toBeUndefined();
});

test("text from other people cannot leave its table cell", () => {
	expect(cell("a | b\n[x](javascript:1) <img>")).not.toMatch(/[|\n<[\]]/);
});

test("a tagline that was cut off is shown in full", () => {
	const cut = { ...skill, tagline: "Tidy a", description: "Tidy a file." };
	expect(about(cut)).toBe("Tidy a file.");
	expect(about({ ...cut, tagline: "Short" })).toBe("Short");
});

test("Ranker's catalog gives a page for each listed repository, but not for a blocked one", () => {
	const page = (s: string) => `https://ranker.flisk.si/p/${s}`;
	const items = [
		{ repo: "A/b", state: "listed", page: page("a-b") },
		{ repo: "bad/one", state: "blocked", page: page("bad-one") },
		{ repo: "not/here", state: "listed", page: page("not-here") },
		{ repo: "odd/page", state: "listed", page: "https://example.com/p/x" },
	];
	const repos = new Set(["a/b", "bad/one", "odd/page"]);
	expect(rankedFrom({ version: 1, items }, repos)).toEqual({ "a/b": "a-b" });
	expect(() => rankedFrom({ version: 2 }, repos)).toThrow();
});

test("every skill of the catalog is in the README once, and Ranker's badges are live", () => {
	const skills = readSkills();
	const text = render(skills, readRanked());
	const rows = text
		.split("\n")
		.filter((l) =>
			/^\| \*\*\[.*SKILL\.md\)|^\| \*\*\[.*\| (\[|`npx|$)/.test(l),
		);
	for (const s of skills) expect(text).toContain(`](${s.url})**`);
	expect(rows.length).toBeGreaterThanOrEqual(skills.length);
	expect(text).toContain("https://ranker.flisk.si/badge/");
	expect(text).not.toContain("undefined");
});
