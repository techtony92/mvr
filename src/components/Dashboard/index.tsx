import { DynamicCard } from '../Dynamic/Card'
import { AreaChartLive } from '../Charts/Area'
export function MainDashboard() {
  return (
    <div
      id="dashboard"
      data-as="dashboard"
      className="w-full h-auto pt-2 pb-12 bg-slate-800 rounded-3xl"
    >
      <div data-as="top-dash-inputs" className="h-16 w-full"></div>
      <div data-as="h-divider" className="border-1 solid border-slate-950 w-full"></div>
      <div className="flex flex-row justify-start items-start w-full">
        <div data-as="v-divider" className="border-1 solid border-slate-950 w-[0.1rem] h-92"></div>
        <div id="innerDash" className="w-full h-auto p-8 ">
          <h1>Dashboard</h1>
          <div className="w-full flex flex-row justify-start items-start gap-12">
            <DynamicCard directive="Active Users" />
            <DynamicCard directive="Active Users" />
            <DynamicCard directive="Active Users" />
          </div>
        </div>
        <div data-as="v-divider" className="border-1 solid border-slate-950 w-[0.1rem] h-92"></div>
      </div>
      <AreaChartLive />
      {/*Calender */}
      {/* Earnings */}
      {/* Visits & Views */}
      {/* Reminders */}
      {/* Tasks */}
      {/* ! DO NOT forget his ecommerce integration
            for his merch.
      !*/}
      <div data-as="h-divider" className="border-1 solid border-slate-950 w-full"></div>
    </div>
  )
}
