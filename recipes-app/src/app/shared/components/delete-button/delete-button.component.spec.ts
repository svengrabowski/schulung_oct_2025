import { createComponentFactory, Spectator } from "@ngneat/spectator/jest";
import { DeleteButtonComponent } from "@shared/exports";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { of } from "rxjs";

describe(DeleteButtonComponent.name, () => {
  let spectator: Spectator<DeleteButtonComponent>;
  const createComponent = createComponentFactory({
    component: DeleteButtonComponent,
    providers: [MatDialog]
  });

  beforeEach(() => spectator = createComponent());

  it('should create the component', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should emit without confirm dialog', () => {
    const dialogSpy = jest.spyOn(spectator.inject<MatDialog>(MatDialog), 'open').mockReturnValue(({ afterClosed: () => of(true) } as unknown as MatDialogRef<unknown, unknown>));
    let emitted = false;

    spectator.output('deleteButtonClicked').subscribe(() => (emitted = true));
    spectator.click('button');

    expect(dialogSpy).not.toHaveBeenCalled();
    expect(emitted).toEqual(true);
  });

  it('should emit with confirm dialog', () => {
    const dialogSpy = jest.spyOn(spectator.inject<MatDialog>(MatDialog), 'open').mockReturnValue(({ afterClosed: () => of(true) } as unknown as MatDialogRef<unknown, unknown>))
    let emitted = false;

    spectator.setInput("withConfirm", true);
    spectator.output('deleteButtonClicked').subscribe(() => (emitted = true));

    spectator.click('button');

    expect(emitted).toEqual(true);
    expect(dialogSpy).toHaveBeenCalledTimes(1);
  });

  it('should not emit with confirm dialog', () => {
    const dialogSpy = jest.spyOn(spectator.inject<MatDialog>(MatDialog), 'open').mockReturnValue(({ afterClosed: () => of(false) } as unknown as MatDialogRef<unknown, unknown>))
    let emitted = false;

    spectator.setInput("withConfirm", true);
    spectator.output('deleteButtonClicked').subscribe(() => (emitted = true));

    spectator.click('button');

    expect(emitted).toEqual(false);
    expect(dialogSpy).toHaveBeenCalledTimes(1);
  });
});
