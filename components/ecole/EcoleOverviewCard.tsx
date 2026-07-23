
interface EcoleOverviewCardProps {
    name                    : string;
    number_salle_classes    : number;
    number_eleves           : number;
    number_enseignants      : number;
}

export default function EcoleOverviewCard (props:EcoleOverviewCardProps)  {
    return (
        <div className="w-[380px] h-[220px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between transition-all m-10">
            {/*<!-- Centered Header Section -->*/}
            <div className="text-center pt-2">
                <h3 className="text-xl font-bold text-blue-800 dark:text-white truncate" title={props.name}>
                {props.name}
                </h3>
            </div>

        {/*<!-- 3 Horizontal Button Links -->*/}
        <div className="grid grid-cols-3 gap-3">
        
            {/*<!-- Classrooms Link -->*/}
            <a href="/classrooms" className="group flex flex-col items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3 text-center transition-all hover:border-indigo-500 hover:bg-indigo-50/60 dark:hover:bg-indigo-950/40 dark:hover:border-indigo-500">
            <span className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {props.number_salle_classes}
            </span>
            <span className="text-xs font-medium text-red-800 dark:text-slate-400 group-hover:text-indigo-600/80 dark:group-hover:text-indigo-400/80 transition-colors">
                CLASSES
            </span>
            </a>

            {/*<!-- Students Link -->*/}
            <a href="/students" className="group flex flex-col items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3 text-center transition-all hover:border-indigo-500 hover:bg-indigo-50/60 dark:hover:bg-indigo-950/40 dark:hover:border-indigo-500">
            <span className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {props.number_eleves}
            </span>
            <span className="text-xs font-medium text-green-800 dark:text-slate-400 group-hover:text-indigo-600/80 dark:group-hover:text-indigo-400/80 transition-colors">
                ELEVES
            </span>
            </a>

            {/*<!-- Teachers Link -->*/}
            <a href="/teachers" className="group flex flex-col items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3 text-center transition-all hover:border-indigo-500 hover:bg-indigo-50/60 dark:hover:bg-indigo-950/40 dark:hover:border-indigo-500">
            <span className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {props.number_enseignants}
            </span>
            <span className="text-xs font-medium text-yellow-500 dark:text-slate-400 group-hover:text-indigo-600/80 dark:group-hover:text-indigo-400/80 transition-colors">
                ENSEIGNANTS
            </span>
            </a>

        </div>
</div>
    )
}