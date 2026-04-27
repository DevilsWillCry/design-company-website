import QuoteInfo from "../../QuoteInfo";

function NotesAndHonours() {
  return (
    <div className="w-full h-full pl-10 pr-10 pb-10 pt-10 flex flex-col items-start justify-between bg-cream-warm">
      <QuoteInfo quote={"04 Notes and Honours"} dot={true} />
      <div className="w-full h-full flex flex-row items-center justify-between max-md:flex-col pt-10">
        <h1 className="text-8xl w-1/3 max-md:w-full max-md:text-5xl">
          Some <em className="text-accent">nice things</em> people have said.
        </h1>
        <div>
          <table className="w-full text-2xl border-separate border-spacing-y-6 max-md:text-base md:border-spacing-15">
            <tbody>
              {[
                {
                  year: "2025",
                  org: "D&AD",
                  desc: "Yellow Pencil — Editorial Design (The Quiet Wing, Vol. IV)",
                },
                {
                  year: "2025",
                  org: "Brand New",
                  desc: "Reviewed — Heron Press identity",
                },
                {
                  year: "2024",
                  org: "TDC NYC",
                  desc: "Certificate of Typographic Excellence — Aperture Display",
                },
                {
                  year: "2024",
                  org: "It's Nice That",
                  desc: "Studio of the Month — March",
                },
                {
                  year: "2023",
                  org: "European Design Awards",
                  desc: "Silver — Annual Report",
                }
              ].map((item, i) => (
                <tr
                  key={i}
                  className="block md:table-row border-b border-accent pb-4 md:border-none"
                >
                  <td className="block md:table-cell text-accent text-xl">
                    {item.year}
                  </td>

                  <td className="block md:table-cell">
                    <span className="md:hidden text-line text-sm">
                      Organization
                    </span>
                    <br className="md:hidden" />
                    {item.org}
                  </td>

                  <td className="block md:table-cell">
                    <span className="md:hidden text-line text-sm">Award</span>
                    <br className="md:hidden" />
                    {item.desc}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default NotesAndHonours;
