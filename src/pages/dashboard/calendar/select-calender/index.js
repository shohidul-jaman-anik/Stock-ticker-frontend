import React from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import CustomToolbar from "./customtoolbar";
import { AvatarGroup, Avatar } from "@nextui-org/react";

const localizer = momentLocalizer(moment);

const SelectCalenderPage = () => {
  const myEventsList = [
    {
      start: moment().toDate(),
      end: moment().add(1, "days").toDate(),
      title: (
        <div className="flex flex-col p-0.5 gap-2">
          <div className="flex items-center justify-between">
            <p className="font-bold text-lg opacity-90">Spring 2</p>
            <p className="text-sm opacity-60">08:00AM - 09:00AM</p>
          </div>
          <AvatarGroup size="sm" className="justify-start">
            <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
            <Avatar src="https://i.pravatar.cc/150?u=a04258a2462d826712d" />
            <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
            <Avatar src="https://i.pravatar.cc/150?u=a04258114e29026302d" />
          </AvatarGroup>
        </div>
      ),
    },
    {
      start: moment().add(5, "days").toDate(),
      end: moment().add(2, "days").add(2, "hours").toDate(),
      title: (
        <div className="flex flex-col p-0.5 gap-2">
          <div className="flex items-center justify-between">
            <p className="font-bold text-lg opacity-90">Team Meeting</p>
            <p className="text-sm opacity-60">10:00AM - 12:00PM</p>
          </div>
          <AvatarGroup size="sm" className="justify-start">
            <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026011d" />
            <Avatar src="https://i.pravatar.cc/150?u=a04258a2462d826715d" />
            <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026707d" />
          </AvatarGroup>
        </div>
      ),
    },
    {
      start: moment().add(8, "days").toDate(),
      end: moment().add(3, "days").add(3, "hours").toDate(),
      title: (
        <div className="flex flex-col p-0.5 gap-2">
          <div className="flex items-center justify-between">
            <p className="font-bold text-lg opacity-90">Client Presentation</p>
            <p className="text-sm opacity-60">01:00PM - 04:00PM</p>
          </div>
          <AvatarGroup size="sm" className="justify-start">
            <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026030d" />
            <Avatar src="https://i.pravatar.cc/150?u=a04258a2462d826716d" />
          </AvatarGroup>
        </div>
      ),
    },
    {
      start: moment().add(5, "days").toDate(),
      end: moment().add(5, "days").add(1, "hours").toDate(),
      title: (
        <div className="flex flex-col p-0.5 gap-2">
          <div className="flex items-center justify-between">
            <p className="font-bold text-lg opacity-90">Workshop</p>
            <p className="text-sm opacity-60">09:00AM - 10:00AM</p>
          </div>
          <AvatarGroup size="sm" className="justify-start">
            <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026042d" />
            <Avatar src="https://i.pravatar.cc/150?u=a04258a2462d826718d" />
            <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026709d" />
          </AvatarGroup>
        </div>
      ),
    },
  ];

  return (
      <div className="!max-w-5xl my-4">
        <Calendar
          localizer={localizer}
          defaultDate={new Date()}
          defaultView="month"
          events={myEventsList}
          style={{ height: "80vh" }}
          // className="bg-white text-black"
          components={{
            toolbar: CustomToolbar,
          }}
        />
      </div>
  );
};

export default SelectCalenderPage;