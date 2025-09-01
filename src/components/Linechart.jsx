import { ResponsiveLine } from "@nivo/line";
import { useTheme } from "@mui/material";
import { tokens } from "../theme";
import { mockLineData as data } from "../data/mockData";

const Linechart = ({isDashboard=false}) =>{
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    return(
        <ResponsiveLine /* or Line for fixed dimensions */
        data={data}
        theme={{
        axis: {
          domain: {
            line: {
                stroke: colors.gray[100],
            },
          },
            legend: {
            text: {
                fill: colors.gray[100],
            },
          },
          ticks: {
            line: {
                stroke: colors.gray[100],
                strokeWidth: 1,
            },
            text: {
                fill: colors.gray[100],
            },
            },
        },
        legends:{
            text:{
                fill:colors.gray[100]
            }
        },
        tooltip: {
          container: {
            color: colors.primary[500],
          },
        },
      }}
        margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
        yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: true, reverse: false }}
        xScale={{ type: 'point' }}
        curve="catmullRom"
        enableGridX={false}
        enableGridY={false}
        pointSize={10}
        pointColor={{ theme: 'background' }}
        pointBorderWidth={2}
        pointBorderColor={{ from: 'seriesColor' }}
        pointLabelYOffset={-12}
        enableTouchCrosshair={true}
        useMesh={true}
        legends={[
        {
          anchor: "bottom-right",
          direction: "column",
          justify: false,
          translateX: 100,
          translateY: 0,
          itemsSpacing: 0,
          itemDirection: "left-to-right",
          itemWidth: 80,
          itemHeight: 20,
          itemOpacity: 0.75,
          symbolSize: 12,
          symbolShape: "circle",
          symbolBorderColor: "rgba(0, 0, 0, .5)",
          effects: [
            {
              on: "hover",
              style: {
                itemBackground: "rgba(0, 0, 0, .03)",
                itemOpacity: 1,
              },
            },
          ],
        },
      ]}
      colors={isDashboard ? { datum: "color" } : { scheme: "nivo" }} // added
      yFormat=" >-.2f"
      axisTop={null}
      axisRight={null}
      axisBottom={{
        orient: "bottom",
        tickSize: 0,
        tickPadding: 5,
        tickRotation: 0,
        legend: isDashboard ? undefined : "transportation", // added
        legendOffset: 36,
        legendPosition: "middle",
      }}
      axisLeft={{
        orient: "left",
        tickValues: 5, // added
        tickSize: 3,
        tickPadding: 5,
        tickRotation: 0,
        legend: isDashboard ? undefined : "count", // added
        legendOffset: -40,
        legendPosition: "middle",
      }}
      
    />
    )
}

export default Linechart;