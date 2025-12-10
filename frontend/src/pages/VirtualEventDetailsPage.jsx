import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const VirtualEventDetailsPage = () => {
  const [formData, setFormData] = useState({
    eventType: "",
    lobbyLink: "",
    streamLink: "",
    instructions: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="flex flex-col min-h-screen bg-sand-fade font-display">

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-2xl space-y-8 bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl shadow-lg border border-slate-200">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Virtual Event Details
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Configure settings for your online or hybrid event.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Event Type */}
            <div>
              <Label htmlFor="event-type" className="block text-sm font-semibold">
                Event Type
              </Label>
              <Select
                value={formData.eventType}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, eventType: value }))
                }
              >
                <SelectTrigger className="mt-1 block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-3 text-gray-800 focus:border-primary focus:ring-2 focus:ring-primary">
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="virtual-only">Virtual Only</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                  <SelectItem value="in-person">In-person</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Lobby Link */}
            <div>
              <Label htmlFor="lobby-link" className="block text-sm font-semibold">
                Virtual Lobby Link
              </Label>
              <div className="mt-1 relative rounded-lg">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <span className="material-symbols-outlined text-gray-400">
                    link
                  </span>
                </div>
                <Input
                  id="lobby-link"
                  name="lobbyLink"
                  type="url"
                  placeholder="https://zoom.us/j/..."
                  value={formData.lobbyLink}
                  onChange={handleChange}
                  className="block w-full rounded-lg border border-slate-300 bg-slate-50 py-3 pl-10 pr-3 focus:border-primary focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Stream Link */}
            <div>
              <Label htmlFor="stream-link" className="block text-sm font-semibold">
                Streaming Platform Link
              </Label>
              <div className="mt-1 relative rounded-lg">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <span className="material-symbols-outlined text-gray-400">
                    live_tv
                  </span>
                </div>
                <Input
                  id="stream-link"
                  name="streamLink"
                  type="url"
                  placeholder="https://youtube.com/live/..."
                  value={formData.streamLink}
                  onChange={handleChange}
                  className="block w-full rounded-lg border border-slate-300 bg-slate-50 py-3 pl-10 pr-3 focus:border-primary focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Instructions */}
            <div>
              <Label
                htmlFor="instructions"
                className="block text-sm font-semibold"
              >
                Virtual Event Instructions
              </Label>
              <Textarea
                id="instructions"
                name="instructions"
                rows="4"
                placeholder="e.g., Please mute your mic upon entry. Q&A will be at the end."
                value={formData.instructions}
                onChange={handleChange}
                className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-3 focus:border-primary focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-90 transition"
              >
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default VirtualEventDetailsPage;
