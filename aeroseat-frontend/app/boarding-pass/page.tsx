
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

interface Passenger {
  id: number;
  name: string;
  email: string;
  seat_no: string;
  created_at: string;
}

export default function BoardingPassPage() {
  const router = useRouter();

  const [passenger, setPassenger] = useState<Passenger | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newSeat, setNewSeat] = useState("");
  const [updating, setUpdating] = useState(false);
  const [updateMessage, setUpdateMessage] = useState("");
  const [deleting, setDeleting] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [confirmId, setConfirmId] = useState("");
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    async function fetchPassenger() {
      try {
        const token = sessionStorage.getItem("access_token");

        if (!token) {
          setError("Please log in first.");
          return;
        }

        const tokenPayload = token.split(".")[1];

        const decodedPayload = JSON.parse(
          atob(
            tokenPayload
              .replace(/-/g, "+")
              .replace(/_/g, "/")
              .padEnd(Math.ceil(tokenPayload.length / 4) * 4, "=")
          )
        );

        const userId = decodedPayload.id;

        const response = await api.get(`/users/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setPassenger(response.data);

      } catch (error: any) {
        console.error("Failed to fetch passenger:", error);

        setError(
          error.response?.data?.detail ||
          "Unable to retrieve passenger details."
        );

      } finally {
        setLoading(false);
      }
    }

    fetchPassenger();
  }, []);

  async function handleSeatUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!passenger || !newSeat.trim()) {
      return;
    }

    setUpdating(true);
    setUpdateMessage("");

    try {
      const token = sessionStorage.getItem("access_token");

      if (!token) {
        setUpdateMessage("Please log in again.");
        return;
      }

      const response = await api.put(
        `/users/${passenger.seat_no}`,
        {
          seat_no: newSeat.trim().toUpperCase(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPassenger(response.data);
      setNewSeat("");
      setUpdateMessage("Your seat has been updated successfully.");

    } catch (error: any) {
      console.error("Seat update failed:", error);

      setUpdateMessage(
        error.response?.data?.detail ||
        "Unable to update your seat. Please try again."
      );

    } finally {
      setUpdating(false);
    }
  }

  async function handleDeleteAccount() {
    if (!passenger) return;

    if (confirmId !== String(passenger.id)) {
      setDeleteError("Passenger ID does not match. Please try again.");
      return;
    }

    setDeleting(true);
    setDeleteError("");

    try {
      const token = sessionStorage.getItem("access_token");

      if (!token) {
        setDeleteError("Please log in again.");
        router.push("/login");
        return;
      }

      await api.delete(`/users/${passenger.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      sessionStorage.removeItem("access_token");

      router.push("/login");

    } catch (error: any) {
      console.error("Account deletion failed:", error);

      setDeleteError(
        error.response?.data?.detail ||
        "Unable to delete your account. Please try again."
      );

    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return <main className="p-10">Loading your boarding pass...</main>;
  }

  if (error) {
    return <main className="p-10">{error}</main>;
  }

  if (!passenger) {
    return <main className="p-10">Passenger information unavailable.</main>;
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 flex items-center justify-center">
      <section className="w-full max-w-2xl bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-slate-900 text-white p-8">
          <p className="text-sm tracking-widest text-slate-300">
            AEROSEAT
          </p>

          <h1 className="text-3xl font-bold mt-3">
            Boarding Pass
          </h1>

          <p className="text-slate-300 mt-2">
            Your journey starts here.
          </p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-sm text-slate-500">Passenger name</p>
              <p className="text-lg font-semibold">{passenger.name}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Passenger ID</p>
              <p className="text-lg font-semibold">AS-{passenger.id}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Email</p>
              <p className="font-semibold break-all">{passenger.email}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Seat number</p>
              <p className="text-2xl font-bold">{passenger.seat_no}</p>
            </div>
          </div>

          <div className="border-t border-dashed border-slate-300 my-8" />

          <div>
            <p className="text-sm text-slate-500">Account created</p>
            <p className="font-semibold">
              {new Date(passenger.created_at).toLocaleDateString()}
            </p>
          </div>

          <div className="border-t border-slate-200 my-8" />

          {/* Update and Delete sections */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {/* Update seat */}
            <div>
              <h2 className="text-lg font-bold mb-4">
                Change your seat
              </h2>

              <form onSubmit={handleSeatUpdate}>
                <label
                  htmlFor="new-seat"
                  className="block text-sm font-medium mb-2"
                >
                  New seat number
                </label>

                <div className="flex items-center gap-2">
                  <input
                    id="new-seat"
                    type="text"
                    placeholder="12A"
                    value={newSeat}
                    onChange={(e) =>
                      setNewSeat(e.target.value.toUpperCase().slice(0, 3))
                    }
                    maxLength={3}
                    required
                    className="w-20 border border-slate-300 rounded-lg px-3 py-3 text-center font-semibold uppercase"
                  />

                  <button
                    type="submit"
                    disabled={updating || !newSeat.trim()}
                    className="bg-slate-900 text-white px-4 py-3 rounded-lg text-sm disabled:opacity-50"
                  >
                    {updating ? "Updating..." : "Update"}
                  </button>
                </div>

                {updateMessage && (
                  <p className="text-sm mt-3">{updateMessage}</p>
                )}
              </form>
            </div>

            {/* Delete account */}
            <div>
              <h2 className="text-lg font-bold text-red-600 mb-4">
                Delete account
              </h2>

              <p className="text-sm text-slate-500 mb-4">
                Permanently delete your AeroSeat account and passenger information.
              </p>

              <button
                type="button"
                onClick={() => {
                  setConfirmId("");
                  setDeleteError("");
                  setShowDeleteModal(true);
                }}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg text-sm"
              >
                Delete my account
              </button>
            </div>
          </div>

          <div className="border-t border-slate-200 mt-8" />

          <p className="text-xs text-slate-400 mt-6">
            This boarding pass displays your registered passenger information.
          </p>
        </div>
      </section>

      {/* Delete confirmation modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold text-red-600">
              Delete account?
            </h2>

            <p className="text-sm text-slate-600 mt-3">
              This action is permanent. Your passenger account and
              registered seat will be deleted.
            </p>

            <p className="text-sm font-medium mt-6 mb-2">
              Enter your passenger ID to confirm:
            </p>

            <div className="flex border border-slate-300 rounded-lg overflow-hidden">
              <span className="bg-slate-100 px-4 py-3 font-bold text-slate-700">
                AS-
              </span>

              <input
                type="text"
                inputMode="numeric"
                placeholder="Enter ID number"
                value={confirmId}
                onChange={(e) => {
                  setConfirmId(e.target.value);
                  setDeleteError("");
                }}
                className="flex-1 px-4 py-3 outline-none min-w-0"
              />
            </div>

            {deleteError && (
              <p className="text-sm text-red-600 mt-3">
                {deleteError}
              </p>
            )}

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
                className="flex-1 border border-slate-300 rounded-lg py-3"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={deleting || !confirmId.trim()}
                className="flex-1 bg-red-600 text-white rounded-lg py-3 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
