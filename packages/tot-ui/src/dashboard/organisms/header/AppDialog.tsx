import {
  Button,
  Dialog,
  DialogContent,
  DialogTrigger,
} from "../../../common/atoms";
import { useTranslate } from "../../../hooks";
import { IconProvider } from "../../../common";

export const AppDialog = () => {
  const t = useTranslate("header");
  return (
    <Dialog>
      <DialogTrigger asChild className="hidden lg:flex">
        <Button aria-label="App Dialog Trigger" variant="outline">
          <IconProvider icon="/images/svgs/apps.svg" />
          <span className="hidden md:block">{t("apps")}</span>
        </Button>
      </DialogTrigger>
      <DialogContent>{t("apps")}</DialogContent>
    </Dialog>
  );
};
