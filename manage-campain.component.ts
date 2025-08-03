


declare var mds: any;

@Component({
  selector: "app-manage-campain",
  standalone: true,
  imports: [],
  templateUrl: "./manage-campain.component.html",
  styleUrls: ["./manage-campain.component.scss"],
})
export class ManageCampainComponent implements OnInit, OnChanges {
  formatPersianDate(date: string | number): string {
    const dateStr = date.toString(); // تبدیل به رشته برای اطمینان
    if (dateStr.length !== 8 || isNaN(Number(dateStr))) return "تاریخ نامعتبر"; // بررسی صحت مقدار

    const year = dateStr.substring(0, 4); // چهار رقم اول: سال
    const month = dateStr.substring(4, 6); // دو رقم بعدی: ماه
    const day = dateStr.substring(6, 8); // دو رقم آخر: روز

    return `${year}/${month}/${day}`; // فرمت نهایی
  }
 
}