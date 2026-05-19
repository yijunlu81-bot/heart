import random
import time
import tkinter as tk
from tkinter import font
import numpy as np


def create_popup(text, x, y, color, on_click):
    win = tk.Toplevel()
    win.overrideredirect(True)
    win.geometry(f"100x50+{x}+{y}")
    win.configure(bg=color)

    try:
        custom_font = font.Font(family="微软雅黑", size=10, weight="bold")
    except:
        custom_font = font.Font(size=10, weight="bold")

    label = tk.Label(win, text=text, bg=color, fg="white", font=custom_font)
    label.pack(fill="both", expand=True)

    win.bind("<Button-1>", on_click)
    label.bind("<Button-1>", on_click)
    win.lift()
    return win


def main():
    root = tk.Tk()
    root.withdraw()

    messages = [
        "保持好心情", "别熬夜", "多喝水呀", "好好吃饭", "好好爱自己",
        "天凉了多穿衣服", "我想你了", "顺顺利利", "充实自己"
    ]

    colors = ["#FFB6C1", "#ADD8E6", "#90EE90", "#FFFACD", "#FF69B4", "#87CEEB", "#98FB98", "#FFFFE0"]

    wins = []

    def close_all(event=None):
        for w in wins:
            if w.winfo_exists():
                w.destroy()
        root.destroy()

    screen_width = root.winfo_screenwidth()
    screen_height = root.winfo_screenheight()

    heart_points = []
    for t in range(100):
        t_rad = t / 100 * 2 * 3.1416
        x = 16 * (pow(np.sin(t_rad), 3))
        y = 13 * np.cos(t_rad) - 5 * np.cos(2 * t_rad) - 2 * np.cos(3 * t_rad) - np.cos(4 * t_rad)
        x = int(x * 20 + screen_width / 2)
        y = int(-y * 20 + screen_height / 2 - 100)
        heart_points.append((x, y))

    for i, (x, y) in enumerate(heart_points):
        msg = random.choice(messages)
        color = random.choice(colors)
        win = create_popup(msg, x, y, color, close_all)
        wins.append(win)
        root.update()
        time.sleep(0.05)

    for _ in range(200):
        x = random.randint(0, screen_width - 100)
        y = random.randint(0, screen_height - 50)
        msg = random.choice(messages)
        color = random.choice(colors)
        win = create_popup(msg, x, y, color, close_all)
        wins.append(win)
        root.update()
        time.sleep(0.02)

    root.mainloop()


if __name__ == "__main__":
    main()
